import { createClient } from '@supabase/supabase-js';
import config from '../config/workflow.config.js';
import { logger } from './logService.js';

export class NotificationService {
  static getAdminClient() {
    return createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );
  }

  static buildHTML(name, title, message) {
    const { LOGO_URL } = config.email;
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SpaceX HQ — ${title}</title>
</head>
<body style="margin:0;padding:0;background:#050505;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#050505;min-height:100vh;">
  <tr>
    <td align="center" style="padding:48px 20px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background:#0a0a0a;border:1px solid rgba(255,255,255,0.07);border-bottom:none;border-radius:20px 20px 0 0;padding:28px 36px;text-align:left;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <img src="${LOGO_URL}" alt="SpaceX" width="90" height="auto"
                    style="display:block;filter:brightness(0) invert(1);height:14px;width:auto;" />
                </td>
                <td align="right">
                  <span style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.35);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:3px 9px;">
                    MEMBER PORTAL
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="background:#0f0f0f;border-left:1px solid rgba(255,255,255,0.07);border-right:1px solid rgba(255,255,255,0.07);padding:40px 36px;">
            <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.35);">
              ACCOUNT UPDATE
            </p>
            <h1 style="margin:0 0 24px 0;font-size:22px;font-weight:700;color:#f5f5f5;letter-spacing:-0.02em;line-height:1.3;">
              ${title}
            </h1>
            ${name ? `<p style="margin:0 0 16px 0;font-size:14px;color:rgba(255,255,255,0.55);line-height:1.6;">Hi <strong style="color:#f5f5f5;">${name}</strong>,</p>` : ''}
            <p style="margin:0 0 32px 0;font-size:14px;color:rgba(255,255,255,0.55);line-height:1.6;">
              ${message}
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
  }

  static async notifyMember({ memberId, memberEmail, memberName, type, title, message }) {
    const supabase = this.getAdminClient();
    try {
      await supabase.from('notifications').insert([{
        member_id: memberId,
        type: type || 'system',
        title,
        message,
        read: false,
      }]);
    } catch (err) {
      logger.error('Failed to write notification to local database', { error: err.message, memberId });
    }

    if (memberEmail) {
      try {
        const payload = {
          from: config.email.FROM,
          to: [memberEmail],
          subject: `${title}`,
          html: this.buildHTML(memberName, title, message),
        };
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (!emailRes.ok) {
          const errText = await emailRes.text();
          logger.error('External notification dispatch failed', { status: emailRes.status, error: errText, memberId });
        } else {
          logger.info(`Dispatched email notification successfully`, { memberEmail, action: config.logActions.EMAIL_SENT });
        }
      } catch (err) {
        logger.error('Notification connection transmission error', { error: err.message, memberId });
      }
    }
  }

  static async getNotificationsForMember(memberId) {
    const supabase = this.getAdminClient();
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('member_id', memberId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }

  static async markAsRead(id, memberId) {
    const supabase = this.getAdminClient();
    if (id) {
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', id);
      if (error) throw error;
      return true;
    }
    if (memberId) {
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('member_id', memberId)
        .eq('read', false);
      if (error) throw error;
      return true;
    }
    throw new Error('id or memberId required to mark as read');
  }
}

export default NotificationService;
