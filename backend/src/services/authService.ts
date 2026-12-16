import { UserModel, User, loadImageAsBase64 } from "../models/userModel";
import { generateTokens, verifyRefreshToken } from "../utils/jwt";
import path from "node:path";

export class AuthService {
  static async login(username: string, password: string) {
    console.log("[LOGIN] Step 1: Starting login");

    let user;

    try {
      console.log("[LOGIN] Step 2: Looking up credentials");

      const valid = await UserModel.checkCredential(username, password);

      console.log("[LOGIN] Step 3: Credential result:", valid);

      if (!valid) {
        return null;
      }

      user = await UserModel.findByUsername(username);

      console.log("[LOGIN] Step 4: User lookup:", !!user);

      if (!user) return null;

      console.log("[LOGIN] Step 5: Loading avatar");

      try {
        user.avatar = await loadImageAsBase64(
          path.join(import.meta.dirname, "../src/assets", `${user.id}.png`),
        );
      } catch (error) {
        console.warn(
          `[AUTH] Avatar ${user.id}.png unavailable. Using default.`,
        );

        try {
          user.avatar = await loadImageAsBase64(
            path.join(import.meta.dirname, "../src/assets/0.png"),
          );
        } catch (fallbackError) {
          console.error("[AUTH] Default avatar unavailable:", fallbackError);
          user.avatar = undefined;
        }
      }

      console.log("[LOGIN] Step 6: Generating tokens");

      const { password: _, ...safeUser } = user;

      const tokens = generateTokens({
        userId: user.id,
        username: user.username,
      });

      console.log("[LOGIN] Step 7: Login successful");

      return { user: safeUser, ...tokens };
    } catch (error) {
      console.error("[LOGIN] FAILED:", error);
      throw error;
    }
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
