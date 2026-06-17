import React from 'react';
import useAuth from '../../hooks/useAuth.js';

interface SidebarProps {
  onNav?: (page: string) => void;
  activePage?: string;
}

export function Sidebar({ onNav, activePage }: SidebarProps) {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <aside className="w-full lg:w-64 border-r border-zinc-900 bg-zinc-950 p-6 flex flex-col gap-8 min-h-0">
      <div>
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">Membership status</p>
        <div className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800 rounded-xl p-4">
          <div className={`w-2.5 h-2.5 rounded-full ${user.status === 'ACTIVE' ? 'bg-[#10b981]' : 'bg-[#f59e0b]'}`} />
          <div>
            <p className="text-sm font-semibold text-zinc-100">{user.status || 'PENDING'}</p>
            <p className="text-[10px] font-mono text-[#c5a059] uppercase tracking-wider">{user.tier || 'Explorer'}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2">My cockpit</p>
        {[
          { key: 'dashboard', label: 'Dashboard profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
          { key: 'upgrade', label: 'Upgrade request', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
          { key: 'history', label: 'Payment history', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' }
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => onNav?.(item.key)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
              activePage === item.key
                ? 'bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059]'
                : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-zinc-900">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">Operator support</p>
        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
          Need operational assistance or physical access scheduling?
        </p>
        <a
          href="mailto:support@spacexhqvip.com"
          className="block w-full text-center bg-zinc-900 hover:bg-zinc-800 text-xs font-mono font-bold tracking-widest text-zinc-300 py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all uppercase"
        >
          Contact Mission Control
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
