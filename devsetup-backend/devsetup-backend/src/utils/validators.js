const { body, param } = require('express-validator');

// ── Auth validators ────────────────────────────────────────────────────────

const registerValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 80 }).withMessage('Name must be 2–80 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Za-z]/).withMessage('Password must contain at least one letter')
    .matches(/\d/).withMessage('Password must contain at least one number'),
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required'),
];

// ── Project validators ─────────────────────────────────────────────────────

const createProjectValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Project name is required')
    .isLength({ min: 1, max: 100 }).withMessage('Name must be 1–100 characters')
    .matches(/^[a-zA-Z0-9_-]+$/).withMessage('Name may only contain letters, numbers, hyphens, and underscores'),

  body('repoUrl')
    .trim()
    .notEmpty().withMessage('Repository URL is required')
    .custom((value) => {
      const gitSsh   = /^git@[\w.]+:[\w./-]+\.git$/;
      const gitHttps = /^https?:\/\/(github|gitlab|bitbucket)\.com\/[\w.-]+\/[\w.-]+(\.git)?$/;
      const anyHttps = /^https?:\/\/.+/;
      if (!gitSsh.test(value) && !gitHttps.test(value) && !anyHttps.test(value)) {
        throw new Error('Must be a valid Git repository URL');
      }
      return true;
    }),

  body('projectType')
    .optional()
    .isIn(['auto', 'go', 'node', 'python', 'rust', 'java', 'ruby', 'php'])
    .withMessage('Invalid project type'),

  body('branch')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Branch name must be 1–100 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be at most 500 characters'),
];

// ── Setup run validators ───────────────────────────────────────────────────

const setupRunValidator = [
  body('projectId')
    .notEmpty().withMessage('projectId is required')
    .isMongoId().withMessage('projectId must be a valid MongoDB ObjectId'),
];

// ── Param validators ───────────────────────────────────────────────────────

const mongoIdParam = (name = 'id') => [
  param(name).isMongoId().withMessage(`${name} must be a valid ObjectId`),
];

module.exports = {
  registerValidator,
  loginValidator,
  createProjectValidator,
  setupRunValidator,
  mongoIdParam,
};
