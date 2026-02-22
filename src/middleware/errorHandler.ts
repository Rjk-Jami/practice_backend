import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  const errorResponse = {
    statusCode,
    message,
    error: err.name || "ServerError",
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(errorResponse);
};
