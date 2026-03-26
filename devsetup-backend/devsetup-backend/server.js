'use strict';

// ── Load env first ─────────────────────────────────────────────────────────
require('dotenv').config();

const express     = require('express');
const helmet      = require('helmet');
const cors        = require('cors');
const compression = require('compression');
const morgan      = require('morgan');

// ✅ Match your DB file name (IMPORTANT)
const connectDB = require('./src/config/db');

// ✅ Safe logger fallback (prevents crash)
let logger;
try {
  logger = require('./src/config/logger');
} catch {
  logger = {
    info: console.log,
    error: console.error,
    warn: console.warn,
    http: console.log,
  };
}

// ✅ Safe middleware fallback (prevents crash if not created yet)
let errorHandler, apiLimiter, routes;

try {
  errorHandler = require('./src/middleware/errorHandler');
} catch {
  errorHandler = (err, _req, res, _next) => {
    res.status(500).json({ message: err.message || 'Server Error' });
  };
}

try {
  apiLimiter = require('./src/middleware/rateLimiter').apiLimiter;
} catch {
  apiLimiter = (_req, _res, next) => next();
}

try {
  routes = require('./src/routes');
} catch {
  const router = express.Router();
  router.get('/health', (_req, res) => res.json({ status: 'OK' }));
  routes = router;
}

// ───────────────────────────────────────────────────────────────────────────

const app  = express();
const PORT = process.env.PORT || 5000;
const IS_PROD = process.env.NODE_ENV === 'production';

// ── ENV VALIDATION (non-crashing for dev) ───────────────────────────────────
if (!process.env.JWT_SECRET) {
  logger.warn('⚠️ JWT_SECRET missing (set it in production)');
}

if (!process.env.MONGO_URI) {
  logger.warn('⚠️ MONGO_URI missing (DB will fail to connect)');
}

// ── CORS (FIXED for Vite + production) ─────────────────────────────────────
const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  'http://localhost:5173,http://localhost:3000'
)
  .split(',')
  .map(s => s.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);

    if (allowedOrigins.includes(origin) || !IS_PROD) {
      return cb(null, true);
    }

    return cb(new Error(`CORS not allowed: ${origin}`));
  },
  credentials: true,
}));

// ── Security ───────────────────────────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// ── Compression ────────────────────────────────────────────────────────────
app.use(compression());

// ── Body parsing ───────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// ── Logging ────────────────────────────────────────────────────────────────
if (!IS_PROD) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: msg => logger.http(msg.trim()) },
  }));
}

// ── Trust proxy ────────────────────────────────────────────────────────────
app.set('trust proxy', 1);

// ── Rate limit ─────────────────────────────────────────────────────────────
app.use('/api', apiLimiter);

// ── Routes ─────────────────────────────────────────────────────────────────
app.use('/api', routes);

// ── Root ───────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    service: 'devsetup-backend',
    status: 'running',
  });
});

// ── Error handler ──────────────────────────────────────────────────────────
app.use(errorHandler);

// ───────────────────────────────────────────────────────────────────────────
// 🚀 Start Server
// ───────────────────────────────────────────────────────────────────────────

async function start() {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
    });

    // ── Graceful shutdown ───────────────────────────────────────────────
    const shutdown = async (signal) => {
      logger.warn(`${signal} received. Shutting down...`);

      server.close(async () => {
        try {
          await require('mongoose').disconnect();
          logger.info('MongoDB disconnected');
          process.exit(0);
        } catch {
          process.exit(1);
        }
      });

      setTimeout(() => process.exit(1), 10000);
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (err) {
    logger.error('❌ Failed to start server:', err.message);
    process.exit(1);
  }
}

start();

module.exports = app;