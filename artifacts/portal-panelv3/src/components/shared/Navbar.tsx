import React from 'react';
import useAuth from '../../hooks/useAuth.js';

interface NavbarProps {
  onNav?: (page: string) => void;
  activePage?: string;
}

export function Navbar({ onNav, activePage }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b border-zinc-800 bg-zinc-950 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="cursor-pointer" onClick={() => onNav?.('dashboard')}>
            <h1 className="text-lg font-bold tracking-[0.15em] text-white font-mono uppercase">
              SPACEX <span className="text-[#c5a059]">HQ</span>
            </h1>
          </div>
          
          {user && onNav && (
            <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-400">
              <button
                onClick={() => onNav('dashboard')}
                className={`transition-colors hover:text-[#c5a059] ${activePage === 'dashboard' ? 'text-[#c5a059]' : ''}`}
              >
                Profile
              </button>
              <button
                onClick={() => onNav('upgrade')}
                className={`transition-colors hover:text-[#c5a059] ${activePage === 'upgrade' ? 'text-[#c5a059]' : ''}`}
              >
                Upgrade Request
              </button>
              <button
                onClick={() => onNav('history')}
                className={`transition-colors hover:text-[#c5a059] ${activePage === 'history' ? 'text-[#c5a059]' : ''}`}
              >
                Billing History
              </button>
            </div>
          )}
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest leading-none mb-1">Authenticated</p>
              <p className="text-sm font-semibold text-zinc-200 leading-tight">{user.name}</p>
            </div>

            {user.avatar_url && (
              <img
                src={user.avatar_url}
                alt={user.name}
                className="w-8 h-8 rounded-full border border-[#c5a059]/30 Object-cover"
              />
            )}

            <button
              onClick={logout}
              className="text-xs uppercase font-mono font-bold tracking-widest text-zinc-400 border border-zinc-800 hover:border-zinc-500 rounded-lg px-3 py-1.5 transition-all"
            >
              Sign out
            </button>
          </div>
        ) : (
          <span className="text-xs uppercase font-mono tracking-widest text-[#c5a059] border border-[#c5a059]/20 bg-[#c5a059]/5 rounded-md px-2 py-0.5">
            Member Portal
          </span>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
