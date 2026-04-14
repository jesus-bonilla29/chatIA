import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const errorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Payload inválido",
      issues: err.flatten()
    });
  }

  const message = err instanceof Error ? err.message : "Error interno";
  return res.status(500).json({ message });
};
