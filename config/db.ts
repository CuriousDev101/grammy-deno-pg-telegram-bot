// config/db.ts
import { neon } from "@neon/serverless";
import "@std/dotenv/load";

export const db = neon(Deno.env.get("DATABASE_URL")!);

export const initDb = async () => {
	await db`CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    telegram_id INTEGER UNIQUE NOT NULL,
    name TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;
	console.log("Neon Postgres ready!");
};
