export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' });
}

export function getNextPayments(transactions) {
  const upcoming = transactions
    .filter(t => t.type === 'despesa' && t.dueDate)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  return upcoming;
}

export const PAYMENT_SCHEDULE = [
  { date: '02', description: 'Aluguel + Condomínio', amount: 3100, category: 'Moradia' },
  { date: '05', description: 'Dízimo', amount: 650, category: 'Ofertas' },
  { date: '09', description: 'Convênio Médico', amount: 1019, category: 'Saúde' },
  { date: '15', description: 'Internet', amount: 160, category: 'Utilidades' },
  { date: '20', description: 'Energia', amount: 250, category: 'Utilidades' },
  { date: '28', description: 'Cartão Nubank', amount: 0, category: 'Débito' },
  { date: '30', description: 'Financiamento Carro', amount: 1545, category: 'Transporte' }
];
