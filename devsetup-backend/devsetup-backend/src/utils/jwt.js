const jwt    = require('jsonwebtoken');
const logger = require('../config/logger');

const JWT_SECRET     = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET) {
  logger.error('JWT_SECRET environment variable is not set');
  process.exit(1);
}

/**
 * Sign a JWT payload.
 * @param {object} payload
 * @param {string} [expiresIn]
 * @returns {string} signed token
 */
function signToken(payload, expiresIn = JWT_EXPIRES_IN) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn, algorithm: 'HS256' });
}

/**
 * Verify a JWT and return the decoded payload.
 * Throws JsonWebTokenError / TokenExpiredError on failure.
 * @param {string} token
 * @returns {object} decoded payload
 */
function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
}

/**
 * Build the standard auth response payload.
 * @param {import('../models/User')} user  Mongoose User document
 * @returns {{ token: string, user: object }}
 */
function buildAuthResponse(user) {
  const payload = { sub: user._id.toString(), email: user.email, role: user.role };
  const token   = signToken(payload);
  return {
    token,
    user: {
      id:        user._id,
      name:      user.name,
      email:     user.email,
      role:      user.role,
      createdAt: user.createdAt,
    },
  };
}

module.exports = { signToken, verifyToken, buildAuthResponse };
