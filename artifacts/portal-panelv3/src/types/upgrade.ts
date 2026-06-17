export interface UpgradeRequest {
  id: number;
  member_id: string;
  member_email: string;
  member_name: string;
  current_tier: string;
  requested_tier: string;
  status: 'pending' | 'approved' | 'rejected' | string;
  created_at: string;
  updated_at?: string;
}

export default UpgradeRequest;
