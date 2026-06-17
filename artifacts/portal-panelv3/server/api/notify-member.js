import { createLogger } from '../utils/logger.js';
import { NotificationService } from '../services/notificationService.js';

const logger = createLogger('notify-member');

/**
 * notifyMember(supabase, payload)
 *
 * Legacy helper kept for backward-compat with any direct callers.
 * Delegates to NotificationService so the HTML template and DB logic
 * live in exactly one place.
 *
 * @param {import('@supabase/supabase-js').SupabaseClient} _supabase - Unused (NotificationService manages its own client)
 * @param {{ memberId, memberEmail, memberName, type, title, message }} payload
 */
export async function notifyMember(_supabase, { memberId, memberEmail, memberName, type, title, message }) {
  try {
    await NotificationService.notifyMember({ memberId, memberEmail, memberName, type, title, message });
  } catch (err) {
    logger.error('notifyMember dispatch failed', { error: err.message, memberId });
  }
}
