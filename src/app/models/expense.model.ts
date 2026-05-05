export interface Expense {
  id: string;
  date: string;
  description: string;
  category: 'Food' | 'Travel' | 'Office' | 'Utilities' | 'Other';
  amount: number;
  paymentMode: 'Cash' | 'UPI' | 'Card';
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DailySummary {
  date: string;
  totalAmount: number;
  categoryBreakdown: { [key: string]: number };
}

export enum ExpenseCategory {
  Food = 'Food',
  Travel = 'Travel',
  Office = 'Office',
  Utilities = 'Utilities',
  Other = 'Other'
}

export enum PaymentMode {
  Cash = 'Cash',
  UPI = 'UPI',
  Card = 'Card'
}