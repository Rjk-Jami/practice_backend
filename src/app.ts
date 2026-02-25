import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import v1Router from "./routes/v1/v1_routes";
import { connectDB } from "./config/prisma";

dotenv.config();
const PORT = process.env.PORT || 3000;
const HOST = "localhost";

const app = express();

const origin = [
  "http://10.81.100.28:3000",
  "http://192.168.31.152:3000",
  "http://localhost:3002",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://10.81.100.28:3002",
  "http://10.81.100.28:3001",
];

app.use(
  cors({
    origin: origin,
    credentials: true,
  }),
);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Express API with TypeScript and Prisma",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

app.use("/api/v1", v1Router());

app.listen(PORT, async () => {
  await connectDB();
  console.log(`✅ Server is running on http://${HOST}:${PORT}`);
  console.log(`📁 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`⏰ Started at: ${new Date().toISOString()}`);
});

export default app;
