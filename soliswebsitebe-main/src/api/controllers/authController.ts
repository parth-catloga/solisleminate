import { Request, Response } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import { z } from 'zod';
import { env } from '../../config/env';
import { createUser, findUserByEmail, validateUserCredentials } from '../../services/userService';
import { AuthRequest } from '../middleware/auth';
import { durationToSeconds } from '../../utils/duration';
import { sendError, sendSuccess } from '../../utils/apiResponse';

// Strong password validation: min 8 chars, at least one letter and one number
const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[a-zA-Z]/, 'Password must contain at least one letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .max(128, 'Password must be less than 128 characters');

const registerSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase().max(255),
  password: passwordSchema,
  displayName: z
    .string()
    .min(2, 'Display name must be at least 2 characters')
    .max(100, 'Display name must be less than 100 characters')
    .trim(),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

const buildTokens = (user: { id: string; email: string; display_name: string }) => {
  const payload = { sub: user.id, email: user.email, displayName: user.display_name };
  const accessOptions: SignOptions = { expiresIn: durationToSeconds(env.TOKEN_TTL) };
  const refreshOptions: SignOptions = { expiresIn: durationToSeconds(env.REFRESH_TOKEN_TTL) };
  const accessToken = jwt.sign(payload, env.JWT_SECRET, accessOptions);
  const refreshToken = jwt.sign(payload, env.JWT_SECRET, refreshOptions);
  return { accessToken, refreshToken };
};

export const register = async (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) {
    return sendError(res, 409, 'Email already in use');
  }

  const user = await createUser({
    email: parsed.data.email,
    password: parsed.data.password,
    displayName: parsed.data.displayName,
  });

  const tokens = buildTokens(user);

  return sendSuccess(
    res,
    {
      user: { id: user.id, email: user.email, displayName: user.display_name },
      ...tokens,
    },
    'Registration successful',
    201
  );
};

export const login = async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'Invalid input', parsed.error.flatten().fieldErrors);
  }

  const user = await validateUserCredentials(parsed.data.email, parsed.data.password);
  if (!user) {
    return sendError(res, 401, 'Incorrect email or password');
  }

  const tokens = buildTokens(user);

  return sendSuccess(res, {
    user: { id: user.id, email: user.email, displayName: user.display_name },
    ...tokens,
  });
};

export const me = async (req: AuthRequest, res: Response) => {
  if (!req.user) {
    return sendError(res, 401, 'Unauthorized');
  }
  return sendSuccess(res, { user: req.user }, 'Profile fetched');
};
