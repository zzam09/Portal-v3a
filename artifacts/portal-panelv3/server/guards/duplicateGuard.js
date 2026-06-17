import { createClient } from '@supabase/supabase-js';
import config from '../config/workflow.config.js';

export async function duplicateGuard(req, res, next) {
  const { member_id } = req.body || {};
  if (!member_id) {
    return next();
  }

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { data: existing } = await supabase
    .from('upgrade_requests')
    .select('id')
    .eq('member_id', member_id)
    .eq('status', config.statuses.PENDING)
    .single();

  if (existing) {
    return res.status(409).json({ error: 'You currently have a pending request awaiting review.' });
  }

  next();
}

export default duplicateGuard;
