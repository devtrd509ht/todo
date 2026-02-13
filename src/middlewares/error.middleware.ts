import { Prisma } from "../lib/generated/prisma/client";
import { NextFunction, Request, Response } from "express";

const errorHandler = (
  err: Error | Prisma.PrismaClientKnownRequestError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  let message: string | object = err.message;

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 409;
      message = `Duplicate field value: ${err.meta?.target}`;
    } else if (err.code === "P2025") {
      statusCode = 404;
      message = `Resource not found: ${err.meta?.cause}`;
    }
  }

  res.status(statusCode).json({
    message: message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

export default errorHandler;
