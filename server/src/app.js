import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import healthRoutes from './routes/health.js';
import destinationRoutes from './routes/destinations.js';
import tourRoutes from './routes/tours.js';
import stayRoutes from './routes/stays.js';
import enquiryRoutes from './routes/enquiries.js';
import reviewRoutes from './routes/reviews.js';
import articleRoutes from './routes/articles.js';
import configRoutes from './routes/config.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import { generalApiLimiter } from './middleware/rateLimiters.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  })
);

const DEFAULT_ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:4173',
  'https://bhuladajyu-com.vercel.app',
  'https://bhuladajyu.com',
  'https://www.bhuladajyu.com',
];

const envOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean);

const allowedOrigins = Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...envOrigins]));

const allowVercelPreviews =
  String(process.env.ALLOW_VERCEL_PREVIEWS || 'true').toLowerCase() !== 'false';
const VERCEL_ORIGIN_RE = /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.vercel\.app$/i;

const corsOptions = {
  origin(origin, callback) {
    // Allow server-to-server / curl / Render health checks with no Origin header
    if (!origin) return callback(null, true);
    const clean = origin.replace(/\/$/, '');
    if (
      allowedOrigins.includes(clean) ||
      (allowVercelPreviews && VERCEL_ORIGIN_RE.test(clean))
    ) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '512kb' }));
app.use(express.urlencoded({ extended: false, limit: '512kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use('/api', generalApiLimiter);

app.get('/', (_req, res) => {
  res.json({
    brand: 'BHULADAJYU',
    tagline: 'Find Your Way to the Mountains.',
    health: '/api/health',
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/tours', tourRoutes);
app.use('/api/stays', stayRoutes);
app.use('/api', enquiryRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/config', configRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
