'use strict';

/**
 * Operational error thrown intentionally within the app.
 * The global error handler checks `isOperational` to decide how to respond.
 */
class AppError extends Error {
  /**
   * @param {string} message  Human-readable error message
   * @param {number} statusCode  HTTP status code
   */
  constructor(message, statusCode = 500) {
    super(message);
    this.name         = 'AppError';
    this.statusCode   = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
