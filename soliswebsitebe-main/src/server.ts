import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import apiRoutes from './api/routes';
import { env } from './config/env';
import { swaggerSpec } from './config/swagger';
import { initDb } from './db/pool';
import {
  apiRateLimiter,
  requestSizeLimiter,
  securityHeaders,
} from './api/middleware/security';
import { errorHandler } from './api/middleware/errorHandler';
import { apiInterceptor } from './api/middleware/apiInterceptor';
import { uploadRoot, UPLOAD_URL_PREFIX } from './services/storageService';

// Track if DB is initialized (for serverless environments)
let dbInitialized = false;
const initDbOnce = async () => {
  if (!dbInitialized) {
    await initDb();
    dbInitialized = true;
  }
};

const app = express();

// Trust proxy - Required for Vercel and other reverse proxies
// This allows Express to correctly identify the client IP from X-Forwarded-For headers
// Use '1' to trust the first proxy (recommended for single-proxy deployments like Vercel)
app.set('trust proxy', 1);

// Security headers (Helmet provides additional security)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
        scriptSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
        imgSrc: ["'self'", 'data:', 'https:'],
        fontSrc: ["'self'", 'https://cdn.jsdelivr.net'],
      },
    },
    crossOriginEmbedderPolicy: false, // Allow Swagger UI to work
  })
);
// If using helmet, add a noop middleware to ensure middleware chain continues without blocking requests.
// This is intentionally a no-op and can be removed if not required.
app.use((req, res, next) => {
  next();
});
// Additional security headers
app.use(securityHeaders);

// CORS configuration
app.use(
  cors({
    origin:
      env.NODE_ENV === 'production'
        ? process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:3001', 'https://backend.solislaminates.in', 'http://backend.solislaminates.in']
        : true, // Allow all in development
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400, // 24 hours
  })
);

// Request size limit
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(requestSizeLimiter);

// Rate limiting
app.use('/api', apiRateLimiter);

// Logging
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Uploaded files (images, 360 images, brochure PDFs) stored on this server
app.use(
  UPLOAD_URL_PREFIX,
  express.static(uploadRoot, {
    maxAge: '30d',
    fallthrough: false, // missing file -> 404 instead of the SPA page
    setHeaders: (res) => {
      // Let the website (another origin in development) load these files
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    },
  })
);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', env: env.NODE_ENV });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Solis Laminates API Documentation',
}));

// Initialize DB on first API request (for serverless)
app.use('/api', async (req, res, next) => {
  try {
    await initDbOnce();
    next();
  } catch (error: any) {
    console.error('Database initialization error:', {
      message: error?.message,
      stack: error?.stack,
      code: error?.code,
    });
    // Return a proper error response instead of passing to next
    return res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Database connection failed',
      error: process.env.NODE_ENV === 'development' ? error?.message : undefined,
    });
  }
});

// API Interceptor - Validates JWT token for all API routes (except public auth routes)
app.use('/api', apiInterceptor);

// API Routes
app.use('/api', apiRoutes);

app.use(express.static(path.join(__dirname, 'public')));

// Catch-all handler for SPA routing (must be last)
// Use middleware instead of route pattern to avoid Express 5 path-to-regexp issues
app.use((req, res, next) => {
  // Skip if it's an API route, Swagger docs, or health check
  if (req.path.startsWith('/api') || req.path.startsWith('/api-docs') || req.path.startsWith(UPLOAD_URL_PREFIX) || req.path === '/health') {
    return next();
  }
  // For all other routes, serve index.html (SPA routing)
  res.sendFile(path.join(__dirname, 'public', 'index.html'), (err) => {
    if (err) {
      next(err);
    }
  });
});

// Error handler must be last
app.use(errorHandler);

// Export app for Vercel serverless functions
export default app;

// Bootstrap function for a normal Node.js server (Hostinger, VPS, local).
// Skipped on Vercel, which imports `app` instead. Not tied to require.main,
// because hosting process managers may load this file instead of running it.
const bootstrap = async () => {
  if (!process.env.VERCEL) {
    try {
      await initDb();
      app.listen(env.port, () => {
        console.log(`🚀 API ready on http://localhost:${env.port}`);
      });
    } catch (error) {
      console.error('Failed to start server', error);
      process.exit(1);
    }
  }
};

bootstrap();
