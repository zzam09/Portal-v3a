import React, { useState } from 'react';
import { useUpgrade } from '../../hooks/useUpgrade.js';

interface UpgradeFormProps {
  user: any;
  onSuccess?: () => void;
}

const TIER_DETAILS = [
  {
    key: 'Explorer',
    label: 'Level 1 Applicant',
    price: '$0/mo',
    desc: 'Access to general lobby facilities, standard shuttle transfer reservations, and online flight trackers.',
    benefits: ['General lobby access', 'Standard transfer bookings', 'Online trackers']
  },
  {
    key: 'Pioneer',
    label: 'Level 2 Operator',
    price: '$129/mo',
    desc: 'Priority launch pad viewing terraces, custom flight uniform measurements, and private capsule lounges.',
    benefits: ['Priority viewing terraces', 'Flight suit tailoring', 'Private capsule lounges', '24/7 communications routing']
  },
  {
    key: 'Vanguard',
    label: 'Level 3 Vanguard',
    price: '$499/mo',
    desc: 'Deep-space VIP dining, direct engine engineering briefings, physical keys to test facility quarters.',
    benefits: ['Deep-space dining', 'Direct engineering briefs', 'Facilities master key', 'Vanguard priority boarding status']
  }
];

export function UpgradeForm({ user, onSuccess }: UpgradeFormProps) {
  const [selectedTier, setSelectedTier] = useState<string>('Pioneer');
  const { requestTierUpdate, loading, error } = useUpgrade();
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await requestTierUpdate({
        member_id: user.id,
        member_email: user.email,
        member_name: user.name,
        current_tier: user.tier || 'Explorer',
        requested_tier: selectedTier
      });
      setSuccess(true);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error('Submission failed:', err);
    }
  };

  if (success) {
    return (
      <div className="bg-[#10b981]/5 border border-[#10b981]/20 rounded-2xl p-8 text-center max-w-xl mx-auto my-8">
        <div className="w-12 h-12 bg-[#10b981]/10 text-[#10b981] flex items-center justify-center rounded-full mx-auto mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">Upgrade Request Filed Successfully</h3>
        <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
          Your request to upgrade to the <strong className="text-[#c5a059]">{selectedTier}</strong> tier has been filed securely with Command. Security operators will review your credentials within the next 24 hours.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono tracking-widest px-6 py-3 rounded-xl hover:border-zinc-500 transition-all uppercase font-bold"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 lg:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Request Tier Clearance</h2>
        <p className="text-sm text-zinc-400">
          Request authorization to elevate your flight clearance tier, unlocking special facilities access.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div>
          <label className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-4">Choose Target Level</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TIER_DETAILS.map((tier) => {
              const isCurrent = user?.tier?.toLowerCase() === tier.key.toLowerCase();
              const isSelected = selectedTier === tier.key;

              return (
                <div
                  key={tier.key}
                  onClick={() => !isCurrent && setSelectedTier(tier.key)}
                  className={`border rounded-2xl p-5 flex flex-col justify-between transition-all relative ${
                    isCurrent
                      ? 'border-zinc-800 bg-zinc-900/10 cursor-not-allowed opacity-50'
                      : isSelected
                      ? 'border-[#c5a059]/50 bg-[#c5a059]/5 shadow-lg shadow-[#c5a059]/5 ring-1 ring-[#c5a059]/30 cursor-pointer'
                      : 'border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 cursor-pointer'
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute -top-2.5 left-4 bg-zinc-800 text-zinc-400 border border-zinc-700 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      CURRENT TIER
                    </span>
                  )}
                  <div>
                    <h4 className="text-base font-bold text-white mb-1">{tier.key}</h4>
                    <p className="font-mono text-xs text-[#c5a059] uppercase tracking-wider mb-3">{tier.label}</p>
                    <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed mb-4">{tier.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-900">
                    <p className="text-lg font-bold text-zinc-200 mb-3">{tier.price}</p>
                    <ul className="text-[11px] text-zinc-500 space-y-1.5 list-disc list-inside">
                      {tier.benefits.slice(0, 2).map((b, idx) => (
                        <li key={idx} className="truncate">{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-4 border-t border-zinc-900 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto bg-[#c5a059] text-zinc-950 hover:bg-[#d4b26e] focus:ring-2 focus:ring-[#c5a059]/30 disabled:opacity-50 text-xs font-mono font-bold tracking-widest px-8 py-3.5 rounded-xl transition-all uppercase"
          >
            {loading ? 'Routing Request...' : `Submit Request for ${selectedTier}`}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpgradeForm;
