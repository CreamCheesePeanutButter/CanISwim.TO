import { sqldb } from "../utils/sqldb";
import { readFile } from "node:fs/promises";
import path from "node:path";

export interface User {
  id: number;
  username: string;
  password: string;
  avatar?: string;
}

// Helper to read a file directly as a Base64 Data URL in Node.js
export async function loadImageAsBase64(
  filePath: string,
  mimeType = "image/png",
): Promise<string> {
  const buffer = await readFile(filePath);
  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

export class UserModel {
  static readonly TABLE_NAME = "users";

  static async checkCredential(
    username: string,
    password: string,
  ): Promise<boolean> {
    const result = await sqldb.query(
      `SELECT * FROM ${UserModel.TABLE_NAME} WHERE username = ? AND password = ?`,
      [username, password],
    );
    const row = result.rows[0];
    return row ? true : false;
  }

  static async create(username: string, password: string): Promise<User> {
    const defaultAvatar = await loadImageAsBase64(
      path.join(import.meta.dirname, "../assets/0.png"),
      "image/png",
    );

    // Optional: Include defaultAvatar in your INSERT query if your DB has an avatar column
    const result = await sqldb.query(
      `INSERT INTO ${UserModel.TABLE_NAME} (username, password) VALUES (?, ?)`,
      [username, password],
    );

    return {
      id: Number(result.lastInsertRowid),
      username,
      password,
      avatar: defaultAvatar,
    };
  }

  static async findByUsername(username: string): Promise<User | null> {
    const result = await sqldb.query(
      `SELECT * FROM ${UserModel.TABLE_NAME} WHERE username = ?`,
      [username],
    );
    const row = result.rows[0];
    return row ? (row as unknown as User) : null;
  }
}
