'use strict';

const router     = require('express').Router();
const controller = require('../controllers/projectController');
const { authenticate } = require('../middleware/auth');
const validate   = require('../middleware/validate');
const { apiLimiter }   = require('../middleware/rateLimiter');
const {
  createProjectValidator,
  mongoIdParam,
} = require('../utils/validators');

// All project routes require authentication
router.use(authenticate);
router.use(apiLimiter);

// GET  /api/projects        — list
// POST /api/projects        — create
router
  .route('/')
  .get(controller.listProjects)
  .post(createProjectValidator, validate, controller.createProject);

// GET    /api/projects/:id  — detail
// PATCH  /api/projects/:id  — update
// DELETE /api/projects/:id  — delete
router
  .route('/:id')
  .get(   mongoIdParam('id'), validate, controller.getProject)
  .patch( mongoIdParam('id'), validate, controller.updateProject)
  .delete(mongoIdParam('id'), validate, controller.deleteProject);

module.exports = router;
