import * as Sentry from '@sentry/node';

/**
 * captureError(err, context?)
 *
 * Sends an exception to Sentry when SENTRY_DSN is configured.
 * Safe to call unconditionally — it no-ops if the DSN is absent.
 *
 * @param {Error|unknown} err     - The error to report
 * @param {Record<string,unknown>} [context={}] - Extra key/value pairs attached to the event
 *
 * @example
 * import { captureError } from '../utils/captureError.js';
 *
 * try {
 *   await db.insert(...);
 * } catch (err) {
 *   captureError(err, { action: 'db_insert', memberId });
 * }
 */
export function captureError(err, context = {}) {
  if (!process.env.SENTRY_DSN) return;

  Sentry.withScope((scope) => {
    Object.entries(context).forEach(([key, val]) => scope.setExtra(key, val));
    Sentry.captureException(err);
  });
}
