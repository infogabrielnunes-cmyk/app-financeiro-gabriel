import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import Dashboard from './components/Dashboard';
import FAB from './components/FAB';
import TransactionList from './components/TransactionList';
import QuickEntry from './components/QuickEntry';
import axios from 'axios';

const MP_ACCESS_TOKEN = "APP_USR-5482590941674223-070517-c3d8be17b6ec9d8286690c745df8b24f-2250202899";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);
  const [showQuickEntry, setShowQuickEntry] = useState(false);
  const [loading, setLoading] = useState(true);

  // Carregar transações do Firebase
  useEffect(() => {
    loadTransactions();
    syncMercadoPago();
  }, []);

  const loadTransactions = async () => {
    try {
      const q = query(collection(db, 'transactions'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate?.() || new Date()
      }));
      setTransactions(data.sort((a, b) => b.timestamp - a.timestamp));
      calculateBalance(data);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao carregar transações:', error);
      setLoading(false);
    }
  };

  const syncMercadoPago = async () => {
    try {
      const response = await axios.get('https://api.mercadopago.com/v1/users/me', {
        headers: { Authorization: `Bearer ${MP_ACCESS_TOKEN}` }
      });
      setBalance(response.data.account_balance || 0);
    } catch (error) {
      console.error('Erro ao sincronizar MP:', error);
    }
  };

  const calculateBalance = (data) => {
    const total = data.reduce((acc, tx) => {
      return acc + (tx.type === 'receita' ? tx.amount : -tx.amount);
    }, 0);
    setBalance(total);
  };

  const addTransaction = async (transaction) => {
    try {
      await addDoc(collection(db, 'transactions'), {
        ...transaction,
        timestamp: serverTimestamp()
      });
      setShowQuickEntry(false);
      loadTransactions();
    } catch (error) {
      console.error('Erro ao adicionar transação:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3">
          <h1 className="text-xl font-bold text-white">App Financeiro</h1>
          <p className="text-xs text-gray-400">Gabriel Nunes</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto pb-24">
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            <Dashboard balance={balance} transactions={transactions} />
            <TransactionList transactions={transactions} />
          </>
        )}
      </div>

      {/* FAB Button */}
      <FAB onClick={() => setShowQuickEntry(true)} />

      {/* Quick Entry Modal */}
      {showQuickEntry && (
        <QuickEntry 
          onClose={() => setShowQuickEntry(false)}
          onSubmit={addTransaction}
        />
      )}
    </div>
  );
}
