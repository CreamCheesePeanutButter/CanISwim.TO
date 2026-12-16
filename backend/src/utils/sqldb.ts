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
    if (!url) {
      throw new Error(
        "TURSO_DATABASE_URL is not defined in environment variables.",
      );
    }

    this.client = createClient({
      url,
      authToken: process.env.DB_TOKEN,
    });
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async query(sql: string, args: InValue[] = []): Promise<ResultSet> {
    return await this.client.execute({ sql, args });
  }
}

export const sqldb = Database.getInstance();
