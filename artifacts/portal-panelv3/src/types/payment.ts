export interface PaymentHistory {
  id: number;
  member_id: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed' | string;
  plan: string;
  created_at: string;
  updated_at?: string;
}

export default PaymentHistory;
