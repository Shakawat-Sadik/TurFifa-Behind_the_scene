import type { Response } from "express";

// Single source of truth for the response shape SCIC-13 §5 mandates:
//   { "success": true, "message": "...", "data": {} }
// No route should hand-roll its own JSON — always go through these helpers
// (or throw ApiError and let errorHandler shape it).

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = "Request successful",
  status = 200,
): Response {
  const body: ApiResponse<T> = { success: true, message, data };
  return res.status(status).json(body);
}

export function sendError(
  res: Response,
  message: string,
  status = 500,
  data: unknown = null,
): Response {
  const body: ApiResponse<unknown> = { success: false, message, data };
  return res.status(status).json(body);
}

/** Throw from anywhere in a service/route; errorHandler turns it into the envelope. */
export class ApiError extends Error {
  readonly status: number;
  readonly details: unknown;

  constructor(status: number, message: string, details: unknown = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}
