import React from 'react';
import { formatCurrency, formatDate } from '../utils/helpers';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function TransactionList({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p>Nenhuma transação registrada</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <h3 className="text-sm font-semibold text-gray-400 mb-3">Transações Recentes</h3>
      {transactions.slice(0, 10).map((tx) => (
        <div key={tx.id} className="flex items-center justify-between bg-gray-900 p-3 rounded-lg border border-gray-800 hover:border-gray-700 transition">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${tx.type === 'receita' ? 'bg-green-900/50' : 'bg-red-900/50'}`}>
              {tx.type === 'receita' ? (
                <ArrowUp className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowDown className="w-4 h-4 text-red-500" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-200">{tx.description}</p>
              <p className="text-xs text-gray-500">{tx.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`font-bold ${tx.type === 'receita' ? 'text-green-400' : 'text-red-400'}`}>
              {tx.type === 'receita' ? '+' : '-'}{formatCurrency(tx.amount)}
            </p>
            <p className="text-xs text-gray-500">{formatDate(tx.timestamp)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
