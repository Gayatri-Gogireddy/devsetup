const mongoose = require('mongoose');

// ── Log entry sub-schema ───────────────────────────────────────────────────
const logEntrySchema = new mongoose.Schema(
  {
    level:     { type: String, enum: ['info', 'warn', 'error', 'success'], default: 'info' },
    message:   { type: String, required: true },
    timestamp: { type: Date,   default: Date.now },
  },
  { _id: false },
);

// ── Setup step sub-schema ──────────────────────────────────────────────────
const setupStepSchema = new mongoose.Schema(
  {
    id:          { type: String, required: true },
    label:       { type: String, required: true },
    status:      { type: String, enum: ['pending', 'running', 'completed', 'failed'], default: 'pending' },
    startedAt:   Date,
    completedAt: Date,
    durationMs:  Number,
  },
  { _id: false },
);

// ── Project schema ─────────────────────────────────────────────────────────
const projectSchema = new mongoose.Schema(
  {
    userId: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      'User',
      required: true,
      index:    true,
    },
    name: {
      type:      String,
      required:  [true, 'Project name is required'],
      trim:      true,
      minlength: [1,  'Name cannot be empty'],
      maxlength: [100,'Name must be at most 100 characters'],
      match:     [/^[a-z0-9_-]+$/i, 'Name may only contain letters, numbers, hyphens, and underscores'],
    },
    repoUrl: {
      type:     String,
      required: [true, 'Repository URL is required'],
      trim:     true,
    },
    branch: {
      type:    String,
      default: 'main',
      trim:    true,
    },
    description: {
      type:    String,
      trim:    true,
      maxlength: [500, 'Description must be at most 500 characters'],
    },
    projectType: {
      type:    String,
      enum:    ['auto', 'go', 'node', 'python', 'rust', 'java', 'ruby', 'php', 'unknown'],
      default: 'auto',
    },
    detectedStack: {
      type:    String,
      enum:    ['go', 'node', 'python', 'rust', 'java', 'ruby', 'php', 'unknown', null],
      default: null,
    },
    status: {
      type:    String,
      enum:    ['pending', 'running', 'completed', 'failed'],
      default: 'pending',
      index:   true,
    },
    logs:  { type: [logEntrySchema], default: [] },
    steps: { type: [setupStepSchema], default: [] },
    tools: { type: [String], default: [] },    // e.g. ['go 1.22', 'docker 25.0']
    envVars: { type: [String], default: [] },  // e.g. ['GOPATH=/home/user/go']
    setupDurationMs: Number,
    setupStartedAt:  Date,
    setupEndedAt:    Date,
    lastSetupId:     String,                   // UUID of the latest setup run
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// ── Compound index: user's projects sorted by newest ──────────────────────
projectSchema.index({ userId: 1, createdAt: -1 });
projectSchema.index({ userId: 1, status: 1 });

// ── Virtual: duration in seconds ──────────────────────────────────────────
projectSchema.virtual('setupDurationSec').get(function () {
  if (!this.setupDurationMs) return null;
  return (this.setupDurationMs / 1000).toFixed(1);
});

module.exports = mongoose.model('Project', projectSchema);
