import React from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { formatCurrency, getNextPayments } from '../utils/helpers';

export default function Dashboard({ balance, transactions }) {
  const receitas = transactions
    .filter(t => t.type === 'receita')
    .slice(0, 3)
    .reduce((sum, t) => sum + t.amount, 0);

  const despesas = transactions
    .filter(t => t.type === 'despesa')
    .slice(0, 3)
    .reduce((sum, t) => sum + t.amount, 0);

  const nextPayments = getNextPayments(transactions).slice(0, 3);

  return (
    <div className="space-y-4 p-4">
      {/* Saldo Principal */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white shadow-lg">
        <p className="text-sm opacity-90 mb-1">Saldo Atual</p>
        <h2 className="text-3xl font-bold">{formatCurrency(balance)}</h2>
        <p className="text-xs opacity-75 mt-2">Sincronizado com MercadoPago</p>
      </div>

      {/* Resumo Receitas/Despesas */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-green-900/30 border border-green-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-xs text-gray-400">Receitas</span>
          </div>
          <p className="text-lg font-bold text-green-400">{formatCurrency(receitas)}</p>
        </div>

        <div className="bg-red-900/30 border border-red-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red-500" />
            <span className="text-xs text-gray-400">Despesas</span>
          </div>
          <p className="text-lg font-bold text-red-400">{formatCurrency(-despesas)}</p>
        </div>
      </div>

      {/* Próximos Vencimentos */}
      {nextPayments.length > 0 && (
        <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-400">Próximos Vencimentos</span>
          </div>
          <div className="space-y-2">
            {nextPayments.map((payment, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-gray-300">{payment.description}</span>
                <span className="text-yellow-400 font-medium">{payment.dueDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
