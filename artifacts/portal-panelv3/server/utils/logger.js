import winston from 'winston';

const { combine, timestamp, json, colorize, printf } = winston.format;

const consoleFormat = printf(({ timestamp, level, message, service, ...meta }) => {
  const msg = typeof message === 'object' ? JSON.stringify(message) : message;
  const tag = service ? `[${service}] ` : '';
  const extra = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
  return `[${timestamp}] ${tag}[${level}]: ${msg}${extra}`;
});

/**
 * createLogger(service?)
 *
 * Winston logger factory. Call once per module and keep the result.
 *
 * @param {string} [service='portal'] - Label stamped on every log line
 * @returns {import('winston').Logger}
 *
 * @example
 * import { createLogger } from '../utils/logger.js';
 * const logger = createLogger('auth');
 * logger.info('OTP sent', { email });
 * logger.error('DB write failed', { error: err.message });
 */
export function createLogger(service = 'portal') {
  return winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    defaultMeta: { service },
    format: combine(timestamp(), json()),
    transports: [
      new winston.transports.Console({
        format: combine(colorize(), timestamp(), consoleFormat),
      }),
      new winston.transports.File({
        filename: 'logs/error.log',
        level: 'error',
        maxsize: 5_242_880,
        maxFiles: 5,
      }),
      new winston.transports.File({
        filename: 'logs/workflow.log',
        maxsize: 10_485_760,
        maxFiles: 10,
      }),
    ],
  });
}
