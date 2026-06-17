import { createLogger } from '../utils/logger.js';
import { captureError } from '../utils/captureError.js';
import dbInstance from '../db/knex.js';

export const logger = createLogger('portal');

export class LogService {
  /**
   * Writes a structured audit event to Winston + the workflow_logs DB table.
   * Safe to call fire-and-forget — errors are swallowed and reported to Sentry.
   *
   * @param {string} action   - Event key (use logActions constants from workflow.config.js)
   * @param {string|null} memberId
   * @param {string} message  - Human-readable description
   */
  static async log(action, memberId, message) {
    try {
      logger.info({ action, memberId, message });

      await dbInstance('workflow_logs').insert({
        action,
        member_id: memberId ? String(memberId) : null,
        message,
        created_at: new Date().toISOString(),
      }).catch((err) => {
        logger.warn('Local tracking log database write bypassed', { error: err.message, action });
        captureError(err, { action, memberId });
      });
    } catch (err) {
      captureError(err, { action, memberId });
      logger.error('Logging action to database failed', { error: err.message, action });
    }
  }
}

export default LogService;
