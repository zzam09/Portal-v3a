import winston from 'winston';
import * as Sentry from '@sentry/node';
import dbInstance from '../db/knex.js';

// Configure standard Winston logger instance
export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message, ...meta }) => {
          const printableMessage = typeof message === 'object' ? JSON.stringify(message) : message;
          const metaString = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
          return `[${timestamp}] [${level}]: ${printableMessage}${metaString}`;
        })
      )
    }),
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error',
      maxsize: 5242880, // 5MB limit per file
      maxFiles: 5,
    }),
    new winston.transports.File({ 
      filename: 'logs/workflow.log', 
      maxsize: 10485760, // 10MB limit per file
      maxFiles: 10,
    })
  ]
});

export class LogService {
  static async log(action, memberId, message) {
    try {
      logger.info({ action, memberId, message });
      
      // Log to database audit table (non-blocking)
      await dbInstance('workflow_logs').insert({
        action,
        member_id: memberId ? String(memberId) : null,
        message,
        created_at: new Date().toISOString()
      }).catch((err) => {
        logger.warn('Local tracking log database write bypassed', { error: err.message, action });
        if (process.env.SENTRY_DSN) {
          Sentry.captureException(err);
        }
      });
    } catch (err) {
      if (process.env.SENTRY_DSN) {
        Sentry.captureException(err);
      }
      logger.error('Logging action to database failed', { error: err.message, action });
    }
  }
}

export default LogService;
