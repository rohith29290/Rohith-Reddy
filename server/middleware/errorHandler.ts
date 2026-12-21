import type { NextFunction, Request, Response } from 'express';

export interface HttpError extends Error {
  status?: number;
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const status = typeof err.status === 'number' && err.status >= 400 ? err.status : 500;
  const message =
    status >= 500 ? 'An unexpected server error occurred. Please try again.' : err.message;

  console.error('[server error]', status, err.message);
  res.status(status).json({ error: message });
}
