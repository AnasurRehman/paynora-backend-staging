import dotenv from "dotenv";
import path from "path";
import { Pool } from "pg";

// const envFile = `.env.${process.env.NODE_ENV || "development"}`;

dotenv.config({
  path: path.resolve(process.cwd(), ".env.development"),
});
console.log("Loaded DB_PORT:", process.env.DB_PORT);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// ← ADD THIS FUNCTION
export const connectDB = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ PostgreSQL connected successfully");
    client.release();
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    process.exit(1); // Stop server if DB is down
  }
};

pool.on("error", (err) => {
  console.error("Pool error:", err.stack);
});

export default pool;
