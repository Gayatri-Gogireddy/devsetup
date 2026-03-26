'use strict';

/**
 * Send a standardised success response.
 *
 * @param {import('express').Response} res
 * @param {object} data   Payload to include under `data`
 * @param {string} message
 * @param {number} statusCode
 */
function success(res, data = {}, message = 'OK', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

/**
 * Send a standardised error response.
 *
 * @param {import('express').Response} res
 * @param {string} message
 * @param {number} statusCode
 * @param {object|null} errors  Field-level validation errors
 */
function failure(res, message = 'Something went wrong', statusCode = 500, errors = null) {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
}

/**
 * Convert express-validator errors array → { field: message } map.
 * @param {import('express-validator').ValidationError[]} errorsArray
 */
function formatValidationErrors(errorsArray) {
  return errorsArray.reduce((acc, e) => {
    acc[e.path] = e.msg;
    return acc;
  }, {});
}

module.exports = { success, failure, formatValidationErrors };
