import UpgradeService from '../services/upgradeService.js';
import duplicateGuard from '../guards/duplicateGuard.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { status } = req.query;
      const requests = await UpgradeService.getRequests(status);
      return res.status(200).json({ requests });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    // Apply duplicate prevention logic
    await new Promise((resolve) => duplicateGuard(req, res, resolve));
    if (res.writableEnded) return;

    try {
      const { member_id, member_email, member_name, current_tier, requested_tier } = req.body;
      const data = await UpgradeService.requestUpgrade({
        memberId: member_id,
        memberEmail: member_email,
        memberName: member_name,
        currentTier: current_tier,
        requestedTier: requested_tier
      });
      return res.status(201).json({ ok: true, request: data });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'PUT') {
    try {
      const { id, action } = req.body;
      const result = await UpgradeService.reviewUpgrade(id, action);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
