import NotificationService from '../services/notificationService.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { member_id } = req.query;
      if (!member_id) {
        return res.status(400).json({ error: 'member_id query param required' });
      }
      const notifications = await NotificationService.getNotificationsForMember(member_id);
      return res.status(200).json({ notifications });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  if (req.method === 'PATCH') {
    try {
      const { id, member_id } = req.query;
      await NotificationService.markAsRead(id, member_id);
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
export { handler };
