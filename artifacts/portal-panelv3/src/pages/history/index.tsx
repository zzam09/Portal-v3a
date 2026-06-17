import React, { useEffect, useState } from 'react';
import { fetchPaymentHistory } from '../../lib/api.js';
import PaymentTable from '../../components/history/PaymentTable.js';
import PaymentDetail from '../../components/history/PaymentDetail.js';

interface HistoryPageProps {
  user: any;
}

export function HistoryPage({ user }: HistoryPageProps) {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState<any | null>(null);

  useEffect(() => {
    if (user?.id) {
      setLoading(true);
      fetchPaymentHistory(user.id)
        .then(setHistory)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="space-y-8 animate-fade-in">
      {!selectedPayment && (
        <div className="space-y-6">
          <div>
            <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest block mb-1">Billing and Operations ledger</span>
            <h1 className="text-2xl font-bold tracking-tight text-white">Payment Receipts & Invoices</h1>
          </div>

          {loading ? (
            <div className="text-center font-mono text-xs text-zinc-500 py-12">QUERYING BILLING REPOSITORIES...</div>
          ) : (
            <PaymentTable history={history} onSelect={setSelectedPayment} />
          )}
        </div>
      )}

      {selectedPayment && (
        <PaymentDetail payment={selectedPayment} onBack={() => setSelectedPayment(null)} />
      )}
    </div>
  );
}

export default HistoryPage;
