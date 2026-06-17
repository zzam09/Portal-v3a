import { useState, useCallback } from 'react';
import { createUpgradeRequest, fetchUpgradeRequests } from '../lib/api.js';

export function useUpgrade() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRequests = useCallback(async (status?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUpgradeRequests(status);
      setRequests(data);
    } catch (err: any) {
      setError(err.message || 'Failed load.');
    } finally {
      setLoading(false);
    }
  }, []);

  const requestTierUpdate = async (payload: {
    member_id: string;
    member_email: string;
    member_name: string;
    current_tier: string;
    requested_tier: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const result = await createUpgradeRequest(payload);
      return result;
    } catch (err: any) {
      setError(err.message || 'Request failed.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    requests,
    loading,
    error,
    loadRequests,
    requestTierUpdate
  };
}

export default useUpgrade;
