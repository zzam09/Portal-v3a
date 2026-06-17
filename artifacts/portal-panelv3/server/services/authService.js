import { createClient } from '@supabase/supabase-js';
import { logInfo, logError } from '../utils/consoleCapture.js';

const OTP_TTL_MINUTES = 10;
const FROM_EMAIL = 'noreply@spacexhqvip.com';

export class AuthService {
  static getAdminClient() {
    return createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );
  }

  static generateCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  static buildEmailHTML(code) {
    const LOGO_URL = 'https://upload.wikimedia.org/wikipedia/commons/2/2e/SpaceX_logo_black.svg';
    const digits = code.split('');
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SpaceX HQ — Verification Code</title>
</head>
<body style="margin:0;padding:0;background:#050505;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#050505;min-height:100vh;">
  <tr>
    <td align="center" style="padding:48px 20px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;">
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
        <tr>
          <td style="background:#0f0f0f;border-left:1px solid rgba(255,255,255,0.07);border-right:1px solid rgba(255,255,255,0.07);padding:40px 36px;">
            <p style="margin:0 0 8px 0;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.35);">
              ACCESS VERIFICATION
            </p>
            <h1 style="margin:0 0 24px 0;font-size:22px;font-weight:700;color:#f5f5f5;letter-spacing:-0.02em;line-height:1.3;">
              Your Verification Code
            </h1>
            <p style="margin:0 0 32px 0;font-size:14px;color:rgba(255,255,255,0.55);line-height:1.6;">
              Use the code below to sign in to the SpaceX HQ Member Portal.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
              <tr>
                <td align="center">
                  <table cellpadding="0" cellspacing="0">
                    <tr>
                      ${digits.map(d => `<td style="padding:0 5px;width:52px;height:64px;background:#141414;border:1px solid rgba(197,160,89,0.35);border-radius:12px;font-size:28px;font-weight:700;font-family:'Courier New',Courier,monospace;color:#c5a059;text-align:center;vertical-align:middle;">${d}</td>`).join('')}
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
  }

  static async sendOTP(email) {
    const supabase = this.getAdminClient();

    const { data: member, error: memberErr } = await supabase
      .from('members')
      .select('id, email, status')
      .eq('email', email.toLowerCase())
      .single();

    if (memberErr?.code === 'PGRST116' || !member) {
      throw new Error("You don't have membership access. Please contact your administrator.");
    }
    if (memberErr) throw memberErr;

    // Delete pre-existing OTPs
    await supabase.from('otp_tokens').delete().eq('email', email.toLowerCase());

    const code = this.generateCode();
    const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000).toISOString();

    const { error: insertErr } = await supabase.from('otp_tokens').insert([{
      email: email.toLowerCase(),
      code,
      expires_at: expiresAt,
    }]);
    if (insertErr) throw insertErr;

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [email.toLowerCase()],
        subject: `${code} — Your SpaceX HQ Verification Code`,
        html: this.buildEmailHTML(code),
      }),
    });

    if (!emailRes.ok) {
      throw new Error(`Email delivery failed: ${await emailRes.text()}`);
    }

    return { ok: true };
  }

  static async verifyOTP(email, code) {
    const supabase = this.getAdminClient();

    const { data: token, error: tokenErr } = await supabase
      .from('otp_tokens')
      .select('id, code, expires_at')
      .eq('email', email.toLowerCase())
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (tokenErr?.code === 'PGRST116' || !token) {
      throw new Error('Invalid or expired code. Please request a new one.');
    }
    if (tokenErr) throw tokenErr;

    if (new Date(token.expires_at) < new Date()) {
      await supabase.from('otp_tokens').delete().eq('id', token.id);
      throw new Error('Code has expired. Please request a new one.');
    }

    if (token.code !== String(code).trim()) {
      throw new Error('Incorrect code. Please try again.');
    }

    await supabase.from('otp_tokens').delete().eq('id', token.id);

    const { data: linkData, error: linkErr } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email: email.toLowerCase(),
    });
    if (linkErr) throw linkErr;

    return {
      token_hash: linkData.properties.hashed_token,
      email: email.toLowerCase()
    };
  }

  static async linkAuthUser(authUserId, email) {
    const supabase = this.getAdminClient();

    const { data: member, error: fetchErr } = await supabase
      .from('members')
      .select('id, auth_user_id')
      .eq('email', email.toLowerCase())
      .single();

    if (fetchErr?.code === 'PGRST116') {
      throw new Error('No member record found for this email');
    }
    if (fetchErr) throw fetchErr;

    if (member.auth_user_id) {
      return { linked: false, reason: 'already_linked' };
    }

    await supabase
      .from('members')
      .update({ auth_user_id: authUserId })
      .eq('id', member.id);

    return { linked: true };
  }

  static async manageSupabaseUser({ action, email, name, tier }) {
    const supabaseAdmin = this.getAdminClient();
    const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    if (listError) throw listError;

    if (action === 'add') {
      const existingUser = users.find(u => u.email === email);
      if (existingUser) return { message: 'User already exists', user: existingUser };

      const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
        data: { full_name: name, tier },
        redirectTo: process.env.SITE_URL || undefined
      });
      if (inviteError) throw inviteError;
      return { message: 'User invited successfully', data: inviteData };

    } else if (action === 'delete') {
      const targetUser = users.find(u => u.email === email);
      if (!targetUser) return { message: 'User not found in Auth' };

      const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(targetUser.id);
      if (deleteError) throw deleteError;
      return { message: 'User deleted successfully' };

    } else if (action === 'update') {
      const target = users.find(u => u.email === email);
      if (target) {
        await supabaseAdmin.auth.admin.updateUserById(target.id, {
          user_metadata: { full_name: name, tier }
        });
      }
      return { message: 'User updated' };
    }
    throw new Error('Invalid action');
  }
}

export default AuthService;
