import { Response } from 'express';

export type SuccessResponse<T> = {
  success: true;
  statusCode: number;
  message: string;
  data: T;
};

export type ErrorResponse = {
  success: false;
  statusCode: number;
  message: string;
  errors?: unknown;
};

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200
) => {
  const payload: SuccessResponse<T> = {
    success: true,
    statusCode,
    message,
    data,
  };
  return res.status(statusCode).json(payload);
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  errors?: unknown
) => {
  const payload: ErrorResponse = {
    success: false,
    statusCode,
    message,
  };

  if (errors !== undefined) {
    payload.errors = errors;
  }

  return res.status(statusCode).json(payload);
};

