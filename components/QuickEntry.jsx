import React, { useState } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = [
  'Alimentação', 'Transporte', 'Lazer', 'Saúde',
  'Empresa', 'Ofertas', 'Dívidas', 'Outro'
];

export default function QuickEntry({ onClose, onSubmit }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Alimentação');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('despesa');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return;

    onSubmit({
      amount: parseFloat(amount),
      category,
      description: description || category,
      type
    });

    setAmount('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end animate-fadeIn">
      <div className="w-full bg-gray-900 rounded-t-2xl p-6 space-y-4 border-t border-gray-800 max-w-md mx-auto">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Registrar Transação</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Toggle Receita/Despesa */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setType('receita')}
              className={`flex-1 py-2 rounded-lg font-medium transition ${
                type === 'receita'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Receita +
            </button>
            <button
              type="button"
              onClick={() => setType('despesa')}
              className={`flex-1 py-2 rounded-lg font-medium transition ${
                type === 'despesa'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Despesa -
            </button>
          </div>

          {/* Valor */}
          <div>
            <label className="text-xs text-gray-400 block mb-1">Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
              autoFocus
            />
          </div>

          {/* Categoria */}
          <div>
            <label className="text-xs text-gray-400 block mb-1">Categoria</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Descrição (opcional) */}
          <div>
            <label className="text-xs text-gray-400 block mb-1">Descrição (opcional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Digite uma descrição"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Botão Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg hover:shadow-lg transition mt-6"
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
}
