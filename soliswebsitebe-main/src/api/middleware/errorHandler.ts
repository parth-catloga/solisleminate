import { Request, Response, NextFunction } from 'express';
import { env } from '../../config/env';
import { sendError } from '../../utils/apiResponse';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const isDevelopment = env.NODE_ENV === 'development';

  // Don't leak error details in production
  const message =
    statusCode === 500 && !isDevelopment
      ? 'Internal server error'
      : err.message || 'An error occurred';

  // Log error details (but don't expose to client)
  if (statusCode === 500) {
    console.error('❌ 500 Error:', {
      message: err.message,
      stack: isDevelopment ? err.stack : undefined,
      path: req.path,
      method: req.method,
      url: req.url,
      body: req.body,
      code: (err as any)?.code,
      name: err.name,
    });
  } else {
    console.log(`⚠️  ${statusCode} Error:`, {
      message: err.message,
      path: req.path,
      method: req.method,
    });
  }

  return sendError(
    res,
    statusCode,
    message,
    isDevelopment ? { stack: err.stack } : undefined
  );
};

// Async error wrapper
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

