export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'card' | 'upi' | 'cash' | 'bank';
  status: 'pending' | 'completed' | 'failed';
  date: string;
}

export interface Invoice {
  id: string;
  customerId: string;
  amount: number;
  issuedAt: string;
  dueAt: string;
  paid: boolean;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  description?: string;
}

export interface FinancialReport {
  id: string;
  period: string;
  totalIncome: number;
  totalExpense: number;
  generatedAt: string;
}
