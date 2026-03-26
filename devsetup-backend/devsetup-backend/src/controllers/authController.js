'use strict';

const User               = require('../models/User');
const { buildAuthResponse } = require('../utils/jwt');
const { success, failure }  = require('../utils/response');
const AppError           = require('../utils/AppError');
const logger             = require('../config/logger');

// ── POST /api/auth/register ────────────────────────────────────────────────
async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    // Check for existing account (informative error — timing safe enough for non-critical)
    const existing = await User.findOne({ email });
    if (existing) {
      return failure(res, 'An account with that email already exists.', 409);
    }

    const user = await User.create({ name, email, password });

    logger.info('New user registered', { userId: user._id, email });

    const payload = buildAuthResponse(user);
    return success(res, payload, 'Account created successfully.', 201);
  } catch (err) {
    next(err);
  }
}

// ── POST /api/auth/login ───────────────────────────────────────────────────
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // Select password explicitly (schema has `select: false`)
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      // Generic message — don't reveal which field is wrong
      return failure(res, 'Invalid email or password.', 401);
    }

    if (!user.isActive) {
      return failure(res, 'Your account has been deactivated. Please contact support.', 403);
    }

    // Update last login timestamp (fire-and-forget)
    User.findByIdAndUpdate(user._id, { lastLoginAt: new Date() }).exec();

    logger.info('User logged in', { userId: user._id, email });

    const payload = buildAuthResponse(user);
    return success(res, payload, 'Login successful.');
  } catch (err) {
    next(err);
  }
}

// ── GET /api/auth/me ───────────────────────────────────────────────────────
async function getMe(req, res, next) {
  try {
    // req.user is attached by the authenticate middleware
    return success(res, { user: req.user.toPublic() });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, getMe };
