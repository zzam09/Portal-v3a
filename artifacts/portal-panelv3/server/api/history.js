import HistoryService from '../services/historyService.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { member_id } = req.query;
      if (!member_id) {
        return res.status(400).json({ error: 'member_id query parameter is required' });
      }
      const history = await HistoryService.getPaymentHistory(member_id);
      return res.status(200).json({ history });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const { member_id, amount, status, plan } = req.body;
      const data = await HistoryService.recordPayment(member_id, amount, status, plan);
      return res.status(201).json({ ok: true, data });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
