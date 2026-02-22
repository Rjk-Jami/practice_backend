import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();
const dbConfig: sql.config = {
  user: process.env.ERP_DB_USER,
  password: process.env.ERP_DB_PASSWORD,
  server: process.env.ERP_DB_HOST as string,
  database: process.env.ERP_DB_NAME,
  port: Number(process.env.ERP_DB_PORT),
  options: {
    encrypt: process.env.ERP_DB_ENCRYPT === "true",
    trustServerCertificate: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool: sql.ConnectionPool | null = null;

export const connectMSSQLDB = async (): Promise<sql.ConnectionPool> => {
  try {
    if (pool) return pool;
    pool = await sql.connect(dbConfig);
    console.log("MSSQL connected successfully");
    return pool;
  } catch (error) {
    console.error("Error connecting to MSSQL:", error);
    process.exit(1);
  }
};
