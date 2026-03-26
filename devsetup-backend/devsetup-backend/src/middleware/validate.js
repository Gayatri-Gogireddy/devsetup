'use strict';

const { validationResult } = require('express-validator');
const { failure, formatValidationErrors } = require('../utils/response');

/**
 * Middleware factory — runs preceding express-validator chains, then
 * short-circuits with 422 + field errors if anything failed.
 */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  return failure(
    res,
    'Validation failed',
    422,
    formatValidationErrors(errors.array()),
  );
}

module.exports = validate;
