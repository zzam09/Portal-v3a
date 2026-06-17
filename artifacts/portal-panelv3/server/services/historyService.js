import { createClient } from '@supabase/supabase-js';
import { logger } from './logService.js';

export class HistoryService {
  static getAdminClient() {
    return createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } }
    );
  }

  static async getPaymentHistory(memberId) {
    const supabase = this.getAdminClient();
    const { data, error } = await supabase
      .from('payment_history')
      .select('*')
      .eq('member_id', memberId)
      .order('created_at', { ascending: false });
    
    if (error && error.code !== 'PGRST116') {
      logger.warn('Supabase payment_history query database skip', { error: error.message, memberId });
      return [];
    }
    return data || [];
  }

  static async recordPayment(memberId, amount, status, plan) {
    const supabase = this.getAdminClient();
    const { data, error } = await supabase
      .from('payment_history')
      .insert([{ member_id: memberId, amount, status, plan }])
      .select()
      .single();
    if (error) {
      logger.error('Failed to create payment record in database table', { error: error.message, memberId });
    }
    return data || null;
  }
}

export default HistoryService;
