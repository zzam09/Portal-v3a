import React, { useEffect } from 'react';
import { useUpgrade } from '../../hooks/useUpgrade.js';

interface UpgradeStatusProps {
  user: any;
}

export function UpgradeStatus({ user }: UpgradeStatusProps) {
  const { requests, loadRequests, loading } = useUpgrade();

  useEffect(() => {
    if (user) {
      loadRequests();
    }
  }, [user, loadRequests]);

  const userRequests = requests.filter(r => String(r.member_id) === String(user?.id));

  if (loading) {
    return <div className="text-center font-mono text-xs text-zinc-500 py-6">QUERYING CLOUD REQUESTS...</div>;
  }

  if (userRequests.length === 0) {
    return (
      <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 text-center text-zinc-500 text-sm">
        No past tier elevation requests logged.
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-zinc-900 bg-zinc-950/80">
        <h3 className="text-sm font-semibold font-mono text-zinc-400 uppercase tracking-wider">Log of Requests</h3>
      </div>
      <div className="divide-y divide-zinc-900">
        {userRequests.map((req) => {
          const isPending = req.status === 'pending';
          const isApproved = req.status === 'approved';
          const isRejected = req.status === 'rejected';

          return (
            <div key={req.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white mb-1">
                  Upgrade to <span className="text-[#c5a059]">{req.requested_tier}</span>
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span>Current: {req.current_tier}</span>
                  <span>&bull;</span>
                  <span>Requested: {new Date(req.created_at).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[10px] uppercase font-mono tracking-wider font-bold px-3 py-1.5 rounded-full border ${
                  isPending
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    : isApproved
                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                    : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                }`}>
                  {req.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UpgradeStatus;
