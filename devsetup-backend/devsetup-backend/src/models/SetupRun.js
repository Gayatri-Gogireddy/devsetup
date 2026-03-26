const mongoose = require('mongoose');

/**
 * SetupRun represents a single execution of the setup process for a project.
 * One project can have many runs (retries, re-runs, etc.).
 */
const setupRunSchema = new mongoose.Schema(
  {
    runId:     { type: String, required: true, unique: true, index: true }, // UUID
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
    userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User',    required: true },
    status:    {
      type:    String,
      enum:    ['pending', 'running', 'completed', 'failed'],
      default: 'pending',
    },
    steps: [
      {
        id:          String,
        label:       String,
        status:      { type: String, enum: ['pending', 'running', 'completed', 'failed'], default: 'pending' },
        startedAt:   Date,
        completedAt: Date,
        durationMs:  Number,
        _id: false,
      },
    ],
    logs: [
      {
        level:     { type: String, enum: ['info', 'warn', 'error', 'success'], default: 'info' },
        message:   String,
        timestamp: { type: Date, default: Date.now },
        _id: false,
      },
    ],
    detectedStack: String,
    tools:         [String],
    startedAt:     Date,
    endedAt:       Date,
    durationMs:    Number,
    errorMessage:  String,
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

setupRunSchema.index({ projectId: 1, createdAt: -1 });

module.exports = mongoose.model('SetupRun', setupRunSchema);
