import AuthService from '../services/authService.js';

export default async function handler(req, res) {
  const { action } = req.body || {};
  
  if (req.method === 'POST') {
    // If it's OTP Send
    if (req.path.includes('/otp/send') || action === 'otp_send') {
      try {
        const { email } = req.body;
        const result = await AuthService.sendOTP(email);
        return res.status(200).json(result);
      } catch (err) {
        return res.status(400).json({ error: err.message });
      }
    }

    // If it's OTP Verify
    if (req.path.includes('/otp/verify') || action === 'otp_verify') {
      try {
        const { email, code } = req.body;
        const result = await AuthService.verifyOTP(email, code);
        return res.status(200).json(result);
      } catch (err) {
        return res.status(401).json({ error: err.message });
      }
    }

    // If it's Link Account
    if (req.path.includes('/link') || action === 'link_account') {
      try {
        const { authUserId, email } = req.body;
        const result = await AuthService.linkAuthUser(authUserId, email);
        return res.status(200).json(result);
      } catch (err) {
        return res.status(500).json({ error: err.message });
      }
    }

    // If it's manage Supabase admin accounts
    if (req.path.includes('/manage-user') || action === 'manage_user') {
      try {
        const { subAction, email, name, tier } = req.body;
        const result = await AuthService.manageSupabaseUser({
          action: subAction,
          email,
          name,
          tier
        });
        return res.status(200).json(result);
      } catch (err) {
        return res.status(500).json({ error: err.message });
      }
    }
  }

  return res.status(404).json({ error: 'Endpoint or method not supported' });
}
