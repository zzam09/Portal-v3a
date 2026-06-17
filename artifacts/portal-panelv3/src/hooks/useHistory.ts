import { useState, useCallback } from 'react';
import { fetchPaymentHistory } from '../lib/api.js';

export function useHistory() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(async (memberId: string) => {
    if (!memberId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPaymentHistory(memberId);
      setHistory(data);
    } catch (err: any) {
      setError(err.message || 'Failed billing history retrieval.');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    history,
    loading,
    error,
    loadHistory
  };
}

export default useHistory;
