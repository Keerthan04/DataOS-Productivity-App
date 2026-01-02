
import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";

// Load env from .env.local manually since dotenv might not pick it up if not in cwd root or if we want specific overrides
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
} else {
    dotenv.config();
}

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not defined");
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

async function main() {
  console.log("Enabling vector extension...");
  try {
    await sql`CREATE EXTENSION IF NOT EXISTS vector`;
    console.log("Vector extension enabled successfully.");
  } catch (e) {
    console.error("Failed to enable vector extension:", e);
    process.exit(1);
  }
}

main();
