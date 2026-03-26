const { createLogger, format, transports } = require('winston');
require('winston-daily-rotate-file');
const path = require('path');

const { combine, timestamp, printf, colorize, errors, json } = format;

const LOG_DIR = process.env.LOG_DIR || 'logs';
const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
const IS_PROD = process.env.NODE_ENV === 'production';

// ── Console format (human-readable in dev) ────────────────────────────────
const consoleFormat = combine(
  colorize({ all: true }),
  timestamp({ format: 'HH:mm:ss' }),
  errors({ stack: true }),
  printf(({ level, message, timestamp, stack, ...meta }) => {
    const extras = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
    return `${timestamp} [${level}] ${stack || message}${extras}`;
  }),
);

// ── File format (structured JSON in prod) ─────────────────────────────────
const fileFormat = combine(
  timestamp(),
  errors({ stack: true }),
  json(),
);

const fileTransport = new transports.DailyRotateFile({
  dirname:       LOG_DIR,
  filename:      'devsetup-%DATE%.log',
  datePattern:   'YYYY-MM-DD',
  zippedArchive: true,
  maxSize:       '20m',
  maxFiles:      '14d',
  format:        fileFormat,
  level:         LOG_LEVEL,
});

const errorFileTransport = new transports.DailyRotateFile({
  dirname:       LOG_DIR,
  filename:      'error-%DATE%.log',
  datePattern:   'YYYY-MM-DD',
  zippedArchive: true,
  maxSize:       '20m',
  maxFiles:      '30d',
  format:        fileFormat,
  level:         'error',
});

const logger = createLogger({
  level: LOG_LEVEL,
  transports: [
    new transports.Console({ format: consoleFormat, silent: process.env.NODE_ENV === 'test' }),
    fileTransport,
    errorFileTransport,
  ],
  exceptionHandlers: [
    new transports.Console({ format: consoleFormat }),
    new transports.DailyRotateFile({
      dirname:  LOG_DIR,
      filename: 'exceptions-%DATE%.log',
      format:   fileFormat,
    }),
  ],
  rejectionHandlers: [
    new transports.Console({ format: consoleFormat }),
  ],
});

module.exports = logger;
