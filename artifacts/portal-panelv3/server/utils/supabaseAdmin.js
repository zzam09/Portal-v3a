import { createClient } from '@supabase/supabase-js';

/**
 * getAdminClient()
 *
 * Returns a Supabase client authenticated with the service-role key.
 * Bypasses Row Level Security — only use on the server, never expose to the browser.
 *
 * @returns {import('@supabase/supabase-js').SupabaseClient}
 *
 * @example
 * import { getAdminClient } from '../utils/supabaseAdmin.js';
 *
 * const supabase = getAdminClient();
 * const { data, error } = await supabase.from('members').select('*');
 */
export function getAdminClient() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
