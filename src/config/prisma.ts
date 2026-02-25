import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.DATABASE_URL;

declare global {
  var prisma: PrismaClient | undefined;
}

// Initialize the driver adapter
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// Use existing Prisma client if available, otherwise create new with adapter
export const prisma =
  global.prisma ||
  new PrismaClient({
    adapter,
    log: ["error", "warn"],
  });

// Only set global in development
if (process.env.NODE_ENV !== "production") global.prisma = prisma;

// Help to connect
export const connectDB = async (): Promise<void> => {
  try {
    // With adapter, we might want to check the pool connection
    await pool.query("SELECT 1");
    console.log("✅ Database connection established via Driver Adapter");
  } catch (err) {
    console.error("❌ Prisma connection failed:", err);
    process.exit(1);
  }
};

// Help to disconnect
export const disconnectPrismaClient = async (): Promise<void> => {
  try {
    await prisma.$disconnect();
    await pool.end();
    console.log("Prisma client and pool disconnected");
  } catch (err) {
    console.error("Prisma disconnection failed:", err);
  }
};
