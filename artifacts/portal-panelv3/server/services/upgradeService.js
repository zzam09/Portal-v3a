import config from '../config/workflow.config.js';
import { getAdminClient } from '../utils/supabaseAdmin.js';
import NotificationService from './notificationService.js';
import LogService from './logService.js';

export class UpgradeService {
  static async getRequests(status) {
    const supabase = getAdminClient();
    let query = supabase
      .from('upgrade_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  }

  static async requestUpgrade({ memberId, memberEmail, memberName, currentTier, requestedTier }) {
    const supabase = getAdminClient();

    const { data: existing } = await supabase
      .from('upgrade_requests')
      .select('id')
      .eq('member_id', memberId)
      .eq('status', config.statuses.PENDING)
      .single();

    if (existing) {
      await LogService.log(config.logActions.DUPLICATE_BLOCKED, memberId, `Blocked duplicate pending tier request to group ${requestedTier}`);
      throw new Error('You already have a pending upgrade request.');
    }

    const { data, error } = await supabase
      .from('upgrade_requests')
      .insert([{
        member_id: memberId,
        member_email: memberEmail,
        member_name: memberName,
        current_tier: currentTier,
        requested_tier: requestedTier,
        status: config.statuses.PENDING,
      }])
      .select()
      .single();

    if (error) throw error;

    await LogService.log(config.logActions.REQUEST_CREATED, memberId, `Upgrade request to ${requestedTier} created`);

    await NotificationService.notifyMember({
      memberId,
      memberEmail,
      memberName,
      type: 'upgrade',
      title: config.email.PENDING_SUBJECT,
      message: config.email.PENDING_MESSAGE(requestedTier),
    });

    return data;
  }

  static async reviewUpgrade(requestId, action, reviewerId = '') {
    const supabase = getAdminClient();

    const { data: reqRow, error: fetchErr } = await supabase
      .from('upgrade_requests')
      .select('*')
      .eq('id', requestId)
      .single();

    if (fetchErr || !reqRow) {
      throw new Error('Upgrade request not found');
    }

    const newStatus = action === 'approve' ? config.statuses.APPROVED : config.statuses.REJECTED;

    const { error: updateErr } = await supabase
      .from('upgrade_requests')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', requestId);

    if (updateErr) throw updateErr;

    await LogService.log(config.logActions.STATUS_UPDATED, reqRow.member_id, `Request ${requestId} status updated to ${newStatus}`);

    const displayLevels = {
      Explorer: 'Level 1 Applicant',
      Pioneer:  'Level 2 Operator',
      Vanguard: 'Level 3 Vanguard',
    };

    if (action === 'approve') {
      await supabase
        .from('members')
        .update({
          tier: reqRow.requested_tier,
          display_level: displayLevels[reqRow.requested_tier] || reqRow.requested_tier,
        })
        .eq('id', reqRow.member_id);

      await NotificationService.notifyMember({
        memberId: reqRow.member_id,
        memberEmail: reqRow.member_email,
        memberName: reqRow.member_name,
        type: 'upgrade',
        title: config.email.APPROVED_SUBJECT,
        message: config.email.APPROVED_MESSAGE(reqRow.requested_tier),
      });
    } else {
      await NotificationService.notifyMember({
        memberId: reqRow.member_id,
        memberEmail: reqRow.member_email,
        memberName: reqRow.member_name,
        type: 'system',
        title: config.email.REJECTED_SUBJECT,
        message: config.email.REJECTED_MESSAGE(),
      });
    }

    return { ok: true };
  }
}

export default UpgradeService;
