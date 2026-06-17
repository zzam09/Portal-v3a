import React from 'react';

interface PaymentTableProps {
  history: any[];
  onSelect?: (payment: any) => void;
}

export function PaymentTable({ history, onSelect }: PaymentTableProps) {
  if (history.length === 0) {
    return (
      <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-8 text-center text-zinc-500 text-sm">
        No payment transactions logged under this membership profile.
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-900 bg-zinc-950/80 font-mono text-zinc-500 text-xs uppercase tracking-wider">
              <th className="p-4 lg:p-5">Transaction ID</th>
              <th className="p-4 lg:p-5">Clearance Plan</th>
              <th className="p-4 lg:p-5">Amount</th>
              <th className="p-4 lg:p-5">Status</th>
              <th className="p-4 lg:p-5 text-right">Settled Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900 text-sm text-zinc-300">
            {history.map((record) => {
              const isPaid = record.status?.toLowerCase() === 'paid';
              return (
                <tr
                  key={record.id}
                  onClick={() => onSelect?.(record)}
                  className="hover:bg-zinc-900/40 cursor-pointer transition-colors"
                >
                  <td className="p-4 lg:p-5 font-mono text-xs text-zinc-400">
                    #TXN-{String(record.id).padStart(6, '0')}
                  </td>
                  <td className="p-4 lg:p-5 font-semibold text-white">
                    {record.plan || 'Vanguard'}
                  </td>
                  <td className="p-4 lg:p-5 font-mono">
                    ${Number(record.amount || 0).toFixed(2)}
                  </td>
                  <td className="p-4 lg:p-5">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded-full border ${
                      isPaid
                        ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20'
                        : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                    }`}>
                      {record.status || 'paid'}
                    </span>
                  </td>
                  <td className="p-4 lg:p-5 text-right text-zinc-500 font-mono text-xs">
                    {record.created_at ? new Date(record.created_at).toLocaleDateString() : 'N/A'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentTable;
