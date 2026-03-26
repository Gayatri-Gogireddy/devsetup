'use strict';

const rateLimit = require('express-rate-limit');

const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000; // 15 min
const MAX       = Number(process.env.RATE_LIMIT_MAX)        || 100;

const rateLimitMessage = { success: false, message: 'Too many requests — please try again later.' };

/** General API rate limiter */
const apiLimiter = rateLimit({
  windowMs:          WINDOW_MS,
  max:               MAX,
  standardHeaders:   true,
  legacyHeaders:     false,
  message:           rateLimitMessage,
});

/** Stricter limiter for auth endpoints */
const authLimiter = rateLimit({
  windowMs:          15 * 60 * 1000,  // 15 min fixed
  max:               20,              // only 20 attempts per window
  standardHeaders:   true,
  legacyHeaders:     false,
  message:           rateLimitMessage,
});

/** Very tight limiter for setup execution */
const setupLimiter = rateLimit({
  windowMs:          60 * 1000,       // 1 min
  max:               5,
  standardHeaders:   true,
  legacyHeaders:     false,
  message:           { success: false, message: 'Setup rate limit exceeded. Please wait before triggering another run.' },
});

module.exports = { apiLimiter, authLimiter, setupLimiter };
