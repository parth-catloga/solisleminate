import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';
import { AuthRequest } from './auth';

type PublicRoute = {
  path: string;
  methods?: string[];
  exact?: boolean;
};

// Public routes that don't require authentication
const publicRoutes: PublicRoute[] = [
  { path: '/api/auth/register', methods: ['POST'] },
  { path: '/api/auth/login', methods: ['POST'] },
  { path: '/api/contact', methods: ['POST'] },
  { path: '/api/catalog-download', methods: ['POST'] },
  { path: '/api/categories', methods: ['GET'] },
  { path: '/api/products', methods: ['GET'] },
  { path: '/api/products/random', methods: ['GET'] },
  { path: '/api/products/code', methods: ['GET'] },
  { path: '/api/blogs', methods: ['GET'] },
  { path: '/health', methods: ['GET'], exact: true },
];

/**
 * API Interceptor Middleware
 * Validates JWT token for all API requests except public routes
 */
export const apiInterceptor = (req: AuthRequest, res: Response, next: NextFunction) => {
  // Normalize path to include /api prefix (e.g. /api + /auth/login)
  const normalizedPath = `${req.baseUrl}${req.path}` || req.path;
  const isPublicRoute = publicRoutes.some((route) => {
    const pathMatches = route.exact
      ? normalizedPath === route.path
      : normalizedPath.startsWith(route.path);
    const methodMatches =
      !route.methods || route.methods.includes(req.method.toUpperCase());
    return pathMatches && methodMatches;
  });

  // Allow public routes without authentication
  if (isPublicRoute) {
    return next();
  }

  // For all other routes, require authentication
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    console.log('❌ Auth failed - Missing or invalid authorization header for:', normalizedPath);
    console.log('   Authorization header:', authHeader ? 'Present but invalid format' : 'Missing');
    return res.status(401).json({
      message: 'Unauthorized - Missing or invalid authorization header',
      error: 'A valid JWT token is required. Please login first.',
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    console.log('❌ Auth failed - Token is empty for:', normalizedPath);
    return res.status(401).json({
      message: 'Unauthorized - Missing or invalid authorization header',
      error: 'A valid JWT token is required. Please login first.',
    });
  }

  try {
    // Verify and decode token
    const payload = jwt.verify(token, env.JWT_SECRET) as {
      sub: string;
      email: string;
      displayName: string;
    };

    // Attach user information to request
    req.user = {
      id: payload.sub,
      email: payload.email,
      displayName: payload.displayName,
    };

    // Allow request to proceed
    next();
  } catch (err) {
    // Token is invalid or expired
    console.log('❌ Auth failed for:', normalizedPath);
    if (err instanceof jwt.TokenExpiredError) {
      console.log('   Error: Token expired');
      return res.status(401).json({
        message: 'Unauthorized - Token has expired',
        error: 'Please login again to get a new token',
      });
    }

    if (err instanceof jwt.JsonWebTokenError) {
      console.log('   Error: Invalid token -', err.message);
      return res.status(401).json({
        message: 'Unauthorized - Invalid token',
        error: 'The provided token is invalid. Please login again.',
      });
    }

    console.log('   Error: Unknown error -', err);
    return res.status(401).json({
      message: 'Unauthorized - Authentication failed',
      error: 'Unable to verify token. Please login again.',
    });
  }
};

