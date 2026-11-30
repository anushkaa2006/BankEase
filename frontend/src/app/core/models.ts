export type TransactionType = 'DEPOSIT' | 'TRANSFER_DEBIT' | 'TRANSFER_CREDIT' | 'BILL_PAYMENT';

export interface Transaction {
  reference: string;
  type: TransactionType;
  amount: number;
  balanceAfter: number;
  description: string;
  createdAt: string;
}

export interface Dashboard {
  fullName: string;
  accountType: string;
  accountNumber: string;
  balance: number;
  moneyInThisMonth: number;
  moneyOutThisMonth: number;
  recentTransactions: Transaction[];
}

export interface TransferReceipt {
  reference: string;
  recipientName: string;
  amount: number;
}

export interface Bill {
  biller: string;
  consumerReference: string;
  amount: number;
  status: string;
  createdAt: string;
}

export interface Loan {
  loanType: string;
  amount: number;
  tenureMonths: number | null;
  status: string;
  createdAt: string;
}

export interface Product {
  name: string;
  category: string;
  rate: string;
  risk: string;
  minimum: string;
  tenure: string;
  description: string;
}

/** Credits increase the balance; everything else reduces it. */
export const isCredit = (type: TransactionType) => type === 'DEPOSIT' || type === 'TRANSFER_CREDIT';
