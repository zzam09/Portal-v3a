import React from 'react';

interface PaymentDetailProps {
  payment: any;
  onBack: () => void;
}

export function PaymentDetail({ payment, onBack }: PaymentDetailProps) {
  if (!payment) return null;

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-6 lg:p-8 max-w-2xl mx-auto">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 mb-6 text-xs text-zinc-500 hover:text-zinc-300 font-mono tracking-wider uppercase transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Receipts
      </button>

      <div className="border-b border-zinc-900 pb-6 mb-6">
        <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">Receipt for Space clearance</p>
        <h2 className="text-xl font-bold text-white">#TXN-{String(payment.id).padStart(6, '0')}</h2>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Authorization Plan</span>
            <span className="text-white font-semibold">{payment.plan || 'Vanguard'} Plan</span>
          </div>
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Payment Method</span>
            <span className="text-[#c5a059] font-mono">Credit / Security Escrow</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Settled Amount</span>
            <span className="text-lg font-bold font-mono text-white">${Number(payment.amount || 0).toFixed(2)}</span>
          </div>
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Status</span>
            <span className="inline-block text-[10px] uppercase font-mono tracking-widest bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/20 px-2 py-0.5 rounded-full font-bold">
              {payment.status || 'paid'}
            </span>
          </div>
        </div>

        <div>
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-1">Authorization Authority</span>
          <p className="text-xs text-zinc-400 leading-relaxed font-mono">
            SpaceX HQ Security Admin Division (Cape Canaveral Air Force Station). 
            Digital copy secured on-chain. Valid for immediate terminal entry permission.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentDetail;
