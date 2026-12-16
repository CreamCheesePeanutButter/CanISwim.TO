import express, { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";

// Import routes
import poolRoutes from "./routes/poolRoutes";
import beachRoutes from "./routes/beachRoutes";
import authRoutes from "./routes/authRoutes";
import { sqldb } from "./utils/sqldb";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://caniswim-to-tv4x.onrender.com",
];

// 1. Security and logging middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked: ${origin}`));
      }
    },
    credentials: true,
  }),
);

app.use(helmet());
// app.use(pinoHttp());
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("========== BACKEND ERROR ==========");
  console.error("URL:", req.method, req.originalUrl);
  console.error("ERROR:", err);
  console.error("===================================");

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.statusCode || 500).json({
    status: "error",
    message: "Internal Server Error",
  });
});
app.use(express.json({ limit: "10kb" }));

// 2. Health checks
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
  });
});

app.get("/health/database", async (req, res) => {
  try {
    const result = await sqldb.query("SELECT 1 AS test");

    res.status(200).json({
      status: "connected",
      result: result.rows,
    });
  } catch (error: any) {
    console.error("TURSO CONNECTION TEST FAILED:", error);

    res.status(500).json({
      status: "database_error",
      message: error.message,
      code: error.code,
    });
  }
});

app.get("/health/database/users", async (req, res) => {
  try {
    const result = await sqldb.query("SELECT id, username FROM users LIMIT 5");

    res.json({
      status: "success",
      users: result.rows,
    });
  } catch (error: any) {
    console.error("USERS QUERY FAILED:", error);

    res.status(500).json({
      status: "error",
      message: error.message,
      code: error.code,
    });
  }
});

// 3. API routes
app.use("/pools", poolRoutes);
app.use("/beaches", beachRoutes);
app.use("/auth", authRoutes);

// 4. Centralized error handler (must be last)
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("========== APPLICATION ERROR ==========");
  console.error("URL:", req.originalUrl);
  console.error("METHOD:", req.method);
  console.error("ERROR:", err);
  console.error("========================================");

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: "error",
    message: statusCode === 500 ? "Internal Server Error" : err.message,
  });
});

export default app;
