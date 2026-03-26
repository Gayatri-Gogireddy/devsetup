'use strict';

const Project    = require('../models/Project');
const SetupRun   = require('../models/SetupRun');
const { success, failure } = require('../utils/response');
const AppError   = require('../utils/AppError');
const logger     = require('../config/logger');

// ── GET /api/projects ──────────────────────────────────────────────────────
async function listProjects(req, res, next) {
  try {
    const { status, page = 1, limit = 20, sort = '-createdAt' } = req.query;

    const filter = { userId: req.user._id };
    if (status) filter.status = status;

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Project.countDocuments(filter);

    const projects = await Project
      .find(filter)
      .select('-logs -steps -envVars')    // lightweight list payload
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))
      .lean();

    return success(res, {
      projects,
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
}

// ── POST /api/projects ─────────────────────────────────────────────────────
async function createProject(req, res, next) {
  try {
    const { name, repoUrl, projectType, branch, description } = req.body;

    // Guard: unique project name per user
    const existing = await Project.findOne({ userId: req.user._id, name });
    if (existing) {
      return failure(res, `You already have a project named '${name}'.`, 409);
    }

    const project = await Project.create({
      userId:      req.user._id,
      name,
      repoUrl,
      projectType: projectType || 'auto',
      branch:      branch      || 'main',
      description,
    });

    logger.info('Project created', { userId: req.user._id, projectId: project._id, name });
    return success(res, { project }, 'Project created successfully.', 201);
  } catch (err) {
    next(err);
  }
}

// ── GET /api/projects/:id ──────────────────────────────────────────────────
async function getProject(req, res, next) {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user._id });

    if (!project) {
      return next(new AppError('Project not found.', 404));
    }

    // Attach recent runs summary
    const recentRuns = await SetupRun
      .find({ projectId: project._id })
      .select('runId status startedAt endedAt durationMs')
      .sort('-createdAt')
      .limit(5)
      .lean();

    return success(res, { project, recentRuns });
  } catch (err) {
    next(err);
  }
}

// ── PATCH /api/projects/:id ────────────────────────────────────────────────
async function updateProject(req, res, next) {
  try {
    const ALLOWED = ['name', 'description', 'branch'];
    const updates = {};
    ALLOWED.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true, runValidators: true },
    );

    if (!project) return next(new AppError('Project not found.', 404));

    logger.info('Project updated', { userId: req.user._id, projectId: project._id });
    return success(res, { project }, 'Project updated.');
  } catch (err) {
    next(err);
  }
}

// ── DELETE /api/projects/:id ───────────────────────────────────────────────
async function deleteProject(req, res, next) {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!project) return next(new AppError('Project not found.', 404));

    // Clean up associated setup runs
    await SetupRun.deleteMany({ projectId: project._id });

    logger.info('Project deleted', { userId: req.user._id, projectId: project._id });
    return success(res, {}, 'Project deleted.');
  } catch (err) {
    next(err);
  }
}

module.exports = { listProjects, createProject, getProject, updateProject, deleteProject };
