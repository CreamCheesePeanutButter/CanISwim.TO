import {
  createClient,
  type Client,
  type InValue,
  type ResultSet,
} from "@libsql/client";
import "dotenv/config";

class Database {
  private static instance: Database;
  private client: Client;

  private constructor() {
    const url = process.env.DB_URL;
    const token = process.env.DB_TOKEN;

    if (!url) {
      throw new Error("DB_URL is not defined in environment variables.");
    }

    if (!token) {
      throw new Error("DB_TOKEN is not defined in environment variables.");
    }

    this.client = createClient({
      url,
      authToken: token,
    });
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  public async query(sql: string, args: InValue[] = []): Promise<ResultSet> {
    try {
      return await this.client.execute({ sql, args });
    } catch (error: any) {
      console.error("========== DATABASE QUERY FAILED ==========");
      console.error("SQL:", sql);
      console.error("ERROR CODE:", error.code);
      console.error("ERROR MESSAGE:", error.message);
      console.error("============================================");

      throw error;
    }
  }
}

export const sqldb = Database.getInstance();
