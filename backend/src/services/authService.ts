import { UserModel, User, loadImageAsBase64 } from "../models/userModel";
import { generateTokens, verifyRefreshToken } from "../utils/jwt";
import path from "node:path";

export class AuthService {
  static async login(username: string, password: string) {
    if (await UserModel.checkCredential(username, password)) {
      const user = await UserModel.findByUsername(username);
      if (!user) return null;

      try {
        user.avatar = await loadImageAsBase64(
          path.join(import.meta.dirname, `../assets/${user.id}.png`),
        );
      } catch {
        user.avatar = await loadImageAsBase64(
          path.join(import.meta.dirname, "../assets/0.png"),
        );
      }

      const { password: _, ...safeUser } = user;
      const tokens = generateTokens({
        userId: user.id,
        username: user.username,
      });

      return { user: safeUser, ...tokens };
    }
    return null;
  }

  static async refresh(refreshToken: string) {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await UserModel.findByUsername(decoded.username);
    if (!user) throw new Error("User not found");

    return generateTokens({ userId: user.id, username: user.username });
  }
  static async register(username: string, password: string) {
    const existingUser = await UserModel.findByUsername(username);
    if (existingUser) {
      throw new Error("Username already exists");
    }

    const newUser = await UserModel.create(username, password);
    const { password: _, ...safeUser } = newUser;
    const tokens = generateTokens({
      userId: newUser.id,
      username: newUser.username,
    });

    return { user: safeUser, ...tokens };
  }
}
