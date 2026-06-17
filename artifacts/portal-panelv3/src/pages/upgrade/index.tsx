import React from 'react';
import UpgradeForm from '../../components/upgrade/UpgradeForm.js';
import UpgradeStatus from '../../components/upgrade/UpgradeStatus.js';

interface UpgradePageProps {
  user: any;
}

export function UpgradePage({ user }: UpgradePageProps) {
  if (!user) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest block mb-1">Clearance Elevation Console</span>
          <h1 className="text-2xl font-bold tracking-tight text-white">Request Division Clearance</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UpgradeForm user={user} />
        </div>
        <div className="lg:col-span-1">
          <UpgradeStatus user={user} />
        </div>
      </div>
    </div>
  );
}

export default UpgradePage;
