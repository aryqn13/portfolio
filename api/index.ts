/**
 * Vercel entry point for the API.
 *
 * The frontend is served as static files from the CDN, and this file becomes
 * a serverless function that answers every /api/* request. `vercel.json` is
 * what routes them here. Locally, `packages/web/src/__server.ts` mounts the
 * same Hono app under /api, so there is only ever one copy of the API.
 */
import app from "../packages/web/src/api/index.js";

// Vercel detects Hono apps natively and wraps them with its own
// Fetch-standard adapter — export the Hono instance directly. The
// `hono/vercel` `handle()` wrapper expects a plain Fetch `Request`, but
// Vercel's Node.js runtime hands it something else, which is what threw
// "this.raw.headers.get is not a function" in production.
export default app;
