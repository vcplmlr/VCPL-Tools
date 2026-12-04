import 'dotenv/config';
import express from 'express';
import { getDb } from '../src/server/db.ts';
import { seedRtoIfEmpty } from '../src/server/importers.ts';
import { createApiRouter } from '../src/server/routes.ts';
import { registerSeoAndAdSenseRoutes } from '../src/server/seoRoutes.ts';
import { isSupabaseConfigured } from '../src/server/supabaseClient.ts';

let initialized = false;
function ensureInitialized() {
  if (initialized) return;
  initialized = true;
  if (process.env.VERCEL && isSupabaseConfigured()) {
    return;
  }
  try {
    getDb();
    seedRtoIfEmpty();
  } catch (err) {
    console.warn('[VCPL Vercel Serverless] Directory SQLite warm-up skipped:', err);
  }
}

ensureInitialized();

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '25mb' }));

registerSeoAndAdSenseRoutes(app);
app.use('/api', createApiRouter());

export default app;
