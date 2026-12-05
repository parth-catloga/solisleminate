import { Request, Response, NextFunction } from 'express';
import rateLimit, { ipKeyGenerator } from 'express-rate-limit';
import { timingSafeEqual } from 'crypto';
import jwt from 'jsonwebtoken';
import { isIP } from 'net';
import { env } from '../../config/env';

// The website (Next.js) forwards visitors' API calls from its own server, so without help
// every visitor would look like the same IP and share one rate limit. The website sends the
// visitor's IP in x-client-ip together with x-proxy-secret; that header is only trusted
// when the secret matches PROXY_SECRET, so nobody else can fake an IP to dodge the limits.
const isFromWebsite = (req: Request) => {
  const expected = env.PROXY_SECRET;
  const sent = req.get('x-proxy-secret');
  if (!expected || !sent) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(sent);
  return a.length === b.length && timingSafeEqual(a, b);
};

export const clientIp = (req: Request): string => {
  if (isFromWebsite(req)) {
    const forwarded = req.get('x-client-ip')?.trim();
    if (forwarded && isIP(forwarded)) return forwarded;
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
};

// One limit per visitor (IPv6 visitors are grouped per /56 network, as the library recommends).
const visitorKey = (req: Request) => ipKeyGenerator(clientIp(req));

// Logged-in admins (valid login token) are trusted: the admin panel makes many calls,
// and the general limit is there to stop anonymous abuse, not to block the admin.
const isLoggedInAdmin = (req: Request) => {
  const header = req.get('authorization');
  if (!header?.startsWith('Bearer ')) return false;
  try {
    jwt.verify(header.slice(7), env.JWT_SECRET);
    return true;
  } catch {
    return false;
  }
};

// Rate limiting for authentication endpoints
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: { success: false, statusCode: 429, message: 'Too many authentication attempts, please try again later.' }, // JSON, like other API errors
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Don't count successful requests
  keyGenerator: visitorKey,
});

// General API rate limiter
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Each visitor: 300 requests per 15 minutes (logged-in admins are not limited)
  message: { success: false, statusCode: 429, message: 'Too many requests from this IP, please try again later.' }, // JSON, like other API errors
  skip: isLoggedInAdmin,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: visitorKey,
});

// Strict rate limiter for sensitive operations
export const strictRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each IP to 10 requests per hour
  message: { success: false, statusCode: 429, message: 'Too many requests, please try again later.' }, // JSON, like other API errors
  standardHeaders: true,
  legacyHeaders: false,  keyGenerator: visitorKey,
});

// Request size limiter middleware
export const requestSizeLimiter = (req: Request, res: Response, next: NextFunction) => {
  const contentLength = req.headers['content-length'];
  const maxSize = parseInt(env.FILE_SIZE) * 1024 * 1024; // Convert MB to Bytes

  if (contentLength && parseInt(contentLength) > maxSize) {
    return res.status(413).json({ message: 'Request entity too large' });
  }

  next();
};

// Security headers middleware
export const securityHeaders = (req: Request, res: Response, next: NextFunction) => {
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // Enable XSS protection
  res.setHeader('X-XSS-Protection', '1; mode=block');
  // Referrer policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  // Content Security Policy
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: https:; font-src 'self' https://cdn.jsdelivr.net;"
  );

  next();
};

