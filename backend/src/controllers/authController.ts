import { Request, Response } from "express";
import { AuthService } from "../services/authService";

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const result = await AuthService.login(username, password);

  if (!result) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Store refresh token in an httpOnly cookie
  res.cookie("refreshToken", result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  // Send access token and user data as JSON
  return res.json({
    user: result.user,
    accessToken: result.accessToken,
  });
};

export const refresh = async (req: Request, res: Response) => {
  const token = req.cookies?.refreshToken;
  if (!token) {
    return res.status(401).json({ message: "No refresh token provided" });
  }

  try {
    const tokens = await AuthService.refresh(token);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ accessToken: tokens.accessToken });
  } catch {
    return res
      .status(403)
      .json({ message: "Invalid or expired refresh token" });
  }
};

export const register = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  try {
    const result = await AuthService.register(username, password);

    // Store refresh token in an httpOnly cookie
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Send access token and user data as JSON
    return res.status(201).json({
      user: result.user,
      accessToken: result.accessToken,
    });
  } catch (error) {
    return res.status(400).json({ message: (error as Error).message });
  }
};
