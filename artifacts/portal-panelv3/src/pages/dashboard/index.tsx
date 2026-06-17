import React, { useEffect, useState } from 'react';
import { fetchNotifications } from '../../lib/api.js';

interface DashboardProps {
  user: any;
  onNav?: (page: string) => void;
}

export function Dashboard({ user, onNav }: DashboardProps) {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (user?.id) {
      fetchNotifications(user.id).then(setNotifications).catch(console.error);
    }
  }, [user]);

  const colors: Record<string, string> = {
    'Explorer': '#eab308', // Amber/gold
    'Pioneer': '#60a5fa',  // Blue
    'Vanguard': '#f59e0b', // Deep Amber
  };

  const currentBadgeColor = colors[user?.tier || 'Explorer'] || 'var(--muted)';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Immersive Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-900 p-8 flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="relative z-10 space-y-3 max-w-lg">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 bg-zinc-90 w/10 px-2 py-0.5 rounded border border-zinc-800">
            SYSTEM AUTHENTICATED
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="text-[#c5a059]">{user?.name || 'Operator'}</span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Your telemetry signals are active. Use the links below to request facility upgrades, download clearance passes, or coordinate logistics.
          </p>
        </div>

        {user?.avatar_url && (
          <div className="hidden md:block relative w-24 h-24 rounded-full overflow-hidden border-2 border-[#c5a059]/20 shadow-lg shadow-black/80">
            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Member Profile Card */}
        <div className="lg:col-span-2 bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow-xl shadow-black/40">
          <div className="p-6 border-b border-zinc-900 bg-zinc-950/40 flex items-center justify-between">
            <h3 className="text-sm font-semibold font-mono text-zinc-400 uppercase tracking-wider">CREW IDENTITY PASS</h3>
            <span className="text-[10px] font-mono text-zinc-500 uppercase">SYS-ID: #{String(user?.id || '').substring(0, 8)}</span>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Clearance Level</p>
                <p className="text-sm font-semibold text-white">{user?.clearance || 'INTERNAL'}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">System Tier</p>
                <p className="text-sm font-semibold font-mono" style={{ color: currentBadgeColor }}>
                  {user?.tier || 'Explorer'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Subdivision Role</p>
                <p className="text-sm font-semibold text-white">{user?.role || 'Mission Specialist'}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Assigned Display level</p>
                <p className="text-sm font-semibold text-zinc-300">{user?.display_level || 'Level 1 Applicant'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Duty Sign-on Date</p>
                <p className="text-sm font-semibold text-zinc-300 font-mono">{user?.member_since || 'N/A'}</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-zinc-900/40">
              <button
                onClick={() => onNav?.('upgrade')}
                className="flex-1 bg-[#c5a059] text-zinc-950 font-bold font-mono text-xs uppercase tracking-widest hover:bg-[#d4b26e] py-3.5 rounded-xl transition-all text-center"
              >
                Elevate Tier
              </button>
              <button
                onClick={() => onNav?.('history')}
                className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-bold font-mono text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all text-center"
              >
                Billing history
              </button>
            </div>
          </div>
        </div>

        {/* Live Notification Streams */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden flex flex-col h-full shadow-xl shadow-black/40">
          <div className="p-6 border-b border-zinc-900 bg-zinc-950/40">
            <h3 className="text-sm font-semibold font-mono text-zinc-400 uppercase tracking-wider">Mission Log</h3>
          </div>
          <div className="p-6 flex-1 overflow-y-auto space-y-4 max-h-[340px]">
            {notifications.length === 0 ? (
              <div className="text-center text-xs font-mono text-zinc-600 uppercase tracking-wider py-8">
                No new terminal alerts
              </div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className="relative pl-4 border-l-2 border-[#c5a059]/40 space-y-1 py-1">
                  <p className="text-xs font-bold text-zinc-200 leading-tight">{n.title}</p>
                  <p className="text-[11px] text-zinc-400 leading-snug">{n.message}</p>
                  <span className="block text-[9px] font-mono text-zinc-600">
                    {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
