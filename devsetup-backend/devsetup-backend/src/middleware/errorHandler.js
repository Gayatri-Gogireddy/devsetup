'use strict';

const logger   = require('../config/logger');
const AppError = require('../utils/AppError');

const IS_DEV = process.env.NODE_ENV !== 'production';

// ── Map specific error types → AppError ───────────────────────────────────

function handleCastError(err) {
  return new AppError(`Invalid ${err.path}: ${err.value}`, 400);
}

function handleDuplicateKey(err) {
  const field = Object.keys(err.keyValue || {})[0] || 'field';
  const value = err.keyValue?.[field];
  return new AppError(`The ${field} '${value}' is already in use.`, 409);
}

function handleValidationError(err) {
  const messages = Object.values(err.errors).map(e => e.message).join('. ');
  return new AppError(`Validation failed: ${messages}`, 422);
}

function handleJWTError() {
  return new AppError('Invalid token. Please log in again.', 401);
}

function handleJWTExpired() {
  return new AppError('Your session has expired. Please log in again.', 401);
}

// ── Response senders ──────────────────────────────────────────────────────

function sendDevError(err, res) {
  res.status(err.statusCode).json({
    success:    false,
    message:    err.message,
    statusCode: err.statusCode,
    stack:      err.stack,
    error:      err,
  });
}

function sendProdError(err, res) {
  if (err.isOperational) {
    res.status(err.statusCode).json({ success: false, message: err.message });
  } else {
    // Unknown / programming error — don't leak details
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
}

// ── Main error handler ────────────────────────────────────────────────────

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  err.statusCode = err.statusCode || 500;

  // Log every error
  logger.error('Request error', {
    method:     req.method,
    path:       req.path,
    statusCode: err.statusCode,
    message:    err.message,
    stack:      IS_DEV ? err.stack : undefined,
  });

  let appErr = err;

  // Map Mongoose / JWT errors to AppError
  if (err.name === 'CastError')             appErr = handleCastError(err);
  if (err.code === 11000)                   appErr = handleDuplicateKey(err);
  if (err.name === 'ValidationError')       appErr = handleValidationError(err);
  if (err.name === 'JsonWebTokenError')     appErr = handleJWTError();
  if (err.name === 'TokenExpiredError')     appErr = handleJWTExpired();

  if (IS_DEV) {
    sendDevError(appErr, res);
  } else {
    sendProdError(appErr, res);
  }
}

module.exports = errorHandler;
