import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Bill, Dashboard, Loan, Product, Transaction, TransferReceipt } from './models';

export const API_URL = 'http://localhost:8080/api';

/** The message sent by the backend, or a friendly general one. */
export function errorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) return "We couldn't reach BankEase right now. Please check your connection and try again.";
  return error.error?.message ?? 'Something went wrong on our side. Please try again in a moment.';
}

/** All calls to the backend are listed here. */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  dashboard() {
    return this.http.get<Dashboard>(`${API_URL}/dashboard`);
  }

  transactions() {
    return this.http.get<Transaction[]>(`${API_URL}/transactions`);
  }

  transfer(body: { recipientAccount: string; amount: number; note: string }) {
    return this.http.post<TransferReceipt>(`${API_URL}/transfers`, body);
  }

  bills() {
    return this.http.get<Bill[]>(`${API_URL}/bills`);
  }

  payBill(body: { biller: string; consumerReference: string; amount: number }) {
    return this.http.post<Bill>(`${API_URL}/bills/pay`, body);
  }

  loans() {
    return this.http.get<Loan[]>(`${API_URL}/loans`);
  }

  applyLoan(body: { loanType: string; amount: number; tenureMonths: number }) {
    return this.http.post<Loan>(`${API_URL}/loans`, body);
  }

  products() {
    return this.http.get<Product[]>(`${API_URL}/investments/products`);
  }
}
