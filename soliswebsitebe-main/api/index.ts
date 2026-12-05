// Import from compiled dist folder
// Vercel runs buildCommand first, which compiles src to dist
// Then this file is compiled and can import from the already-compiled dist
import app from '../dist/server';

// Export the Express app as a serverless function handler for Vercel
export default app;

