import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError, sendError } from "./responseEnvelope.js";

/** 404 for unmatched routes — mounted after all route registrations. */
export function notFoundHandler(req: Request, res: Response): Response {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

/**
 * Terminal error middleware. Every error path in the API funnels through here so
 * failures carry the same {success, message, data} envelope as successes
 * (SCIC-13 §5 — the envelope applies to errors too, not just the happy path).
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): Response {
  // Zod validation failures -> 400 with field-level detail in `data`.
  if (err instanceof ZodError) {
    return sendError(res, "Validation failed", 400, err.issues);
  }

  if (err instanceof ApiError) {
    return sendError(res, err.message, err.status, err.details);
  }

  // Anything unexpected: log the real cause server-side, return something generic.
  console.error("[unhandled error]", err);
  const message =
    process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err instanceof Error
        ? err.message
        : "Internal server error";

  return sendError(res, message, 500);
}
