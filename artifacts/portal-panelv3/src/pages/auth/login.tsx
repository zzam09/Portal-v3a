import React, { useState } from 'react';
import useAuth from '../../hooks/useAuth.js';

interface LoginProps {
  onSuccess?: () => void;
  onNavigateToRegister?: () => void;
}

export function Login({ onSuccess, onNavigateToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const { sendCode, verifyCode } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError(null);
    setLoading(true);
    try {
      await sendCode(email);
      setStep('code');
      setInfo(`A verification security digest has been dispatched to ${email}.`);
    } catch (err: any) {
      setError(err.message || 'Verification initial router failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setError(null);
    setLoading(true);
    try {
      await verifyCode(email, code);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || 'Invalid passcode input. Check logs and retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-2xl p-8 shadow-xl shadow-black/40">
        <div className="text-center mb-8">
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#c5a059] mb-2">SpaceX Internal Network</p>
          <h2 className="text-2xl font-bold text-white tracking-widest font-mono uppercase">MEMBER PORTAL</h2>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-xs text-red-400">
            {error}
          </div>
        )}

        {info && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6 text-xs text-zinc-300">
            {info}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">OPERATOR EMAIL</label>
              <input
                type="email"
                required
                placeholder="e.g. elon@spacex.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059] rounded-xl px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-all font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c5a059] text-zinc-950 hover:bg-[#d4b26e] focus:ring-2 focus:ring-[#c5a059]/30 font-bold font-mono text-xs uppercase tracking-widest py-4 rounded-xl transition-all disabled:opacity-50"
            >
              {loading ? 'Validating ID...' : 'Send Access Pin'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCodeSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">VERIFICATION PASSCODE (6 DIGITS)</label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059] rounded-xl px-4 py-3.5 text-center text-lg font-bold text-[#c5a059] space-x-2 outline-none transition-all font-mono"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono">
              <button
                type="button"
                onClick={() => setStep('email')}
                className="text-zinc-500 hover:text-zinc-300 transition-colors uppercase"
              >
                Change Email
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#c5a059] text-zinc-950 hover:bg-[#d4b26e] focus:ring-2 focus:ring-[#c5a059]/30 font-bold font-mono text-xs uppercase tracking-widest py-4 rounded-xl transition-all disabled:opacity-50"
            >
              {loading ? 'Decrypting Secure Seal...' : 'Verify & Enter'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
