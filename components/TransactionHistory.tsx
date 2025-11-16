
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Icons } from './icons';

interface TransactionHistoryProps {
  userId: string;
  title: string;
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ userId, title }) => {
  const { allOrders, allLoanApps } = useAppContext();

  const transactions = [
    ...allOrders
      .filter(o => o.buyerId === userId && o.status === 'Completed' && o.paymentDetails)
      .map(o => ({
        id: o.paymentDetails!.transactionId,
        date: o.paymentDetails!.paymentDate,
        description: `Order: ${o.items.map(i => i.name).join(', ')}`,
        amount: o.paymentDetails!.amount,
        type: 'debit' as const,
      })),
    ...allLoanApps
      .filter(l => l.userId === userId && l.status === 'Approved' && l.paymentDetails)
      .map(l => ({
        id: l.paymentDetails!.transactionId,
        date: l.paymentDetails!.paymentDate,
        description: `Loan Disbursement: ${l.type}`,
        amount: l.amount,
        type: 'credit' as const,
      }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-surface p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        <Icons.CreditCard className="h-6 w-6 text-primary mr-2" />
        <h2 className="text-xl font-bold text-text-primary">{title}</h2>
      </div>
      {transactions.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-text-secondary uppercase">
              <tr>
                <th className="p-2">Date</th>
                <th className="p-2">Description</th>
                <th className="p-2">Transaction ID</th>
                <th className="p-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} className="border-b">
                  <td className="p-2 whitespace-nowrap">{tx.date}</td>
                  <td className="p-2">{tx.description}</td>
                  <td className="p-2 font-mono text-xs">{tx.id.substring(0, 12)}...</td>
                  <td className={`p-2 font-semibold text-right ${tx.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-text-secondary text-center py-5">No transaction history found.</p>
      )}
    </div>
  );
};

export default TransactionHistory;
