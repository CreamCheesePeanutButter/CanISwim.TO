import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || "dev_access_secret";
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || "dev_refresh_secret";

export interface TokenPayload {
  userId: number;
  username: string;
}

export function generateTokens(payload: TokenPayload) {
  // Short-lived: used for authenticating API requests
  const accessToken = jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m" });

  // Long-lived: used only to request a new access token
  const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });

  return { accessToken, refreshToken };
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, ACCESS_SECRET) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, REFRESH_SECRET) as TokenPayload;
}
