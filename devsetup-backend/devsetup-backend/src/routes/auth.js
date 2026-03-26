'use strict';

const router     = require('express').Router();
const controller = require('../controllers/authController');
const validate   = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { authLimiter }  = require('../middleware/rateLimiter');
const {
  registerValidator,
  loginValidator,
} = require('../utils/validators');

// POST /api/auth/register
router.post(
  '/register',
  authLimiter,
  registerValidator,
  validate,
  controller.register,
);

// POST /api/auth/login
router.post(
  '/login',
  authLimiter,
  loginValidator,
  validate,
  controller.login,
);

// GET /api/auth/me  (protected)
router.get(
  '/me',
  authenticate,
  controller.getMe,
);

module.exports = router;
