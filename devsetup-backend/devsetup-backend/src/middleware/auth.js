'use strict';

const User      = require('../models/User');
const { verifyToken } = require('../utils/jwt');
const AppError  = require('../utils/AppError');
const logger    = require('../config/logger');

/**
 * Protect routes — verifies JWT and attaches `req.user`.
 */
async function authenticate(req, res, next) {
  try {
    // 1. Extract token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authentication required. Please log in.', 401));
    }

    const token = authHeader.split(' ')[1];
    if (!token) return next(new AppError('No token provided.', 401));

    // 2. Verify signature and expiry
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(new AppError('Your session has expired. Please log in again.', 401));
      }
      return next(new AppError('Invalid token. Please log in again.', 401));
    }

    // 3. Check user still exists and is active
    const user = await User.findById(decoded.sub).select('+isActive');
    if (!user || !user.isActive) {
      return next(new AppError('The account associated with this token no longer exists.', 401));
    }

    // 4. Attach to request
    req.user = user;
    next();
  } catch (err) {
    logger.error('Auth middleware error', { error: err.message });
    next(err);
  }
}

/**
 * Restrict access to specific roles.
 * @param {...string} roles
 */
function authorize(...roles) {
  return (req, _res, next) => {
    if (!roles.includes(req.user?.role)) {
      return next(new AppError('You do not have permission to perform this action.', 403));
    }
    next();
  };
}

module.exports = { authenticate, authorize };
