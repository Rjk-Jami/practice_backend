import { Router } from "express";

const v1Router = () => {
  const router = Router();

  router.use("/health", (req, res) => {
    return res.json({
      message: "Welcome to Express API with TypeScript and Prisma",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    });
  });

  return router;
};

export default v1Router;
