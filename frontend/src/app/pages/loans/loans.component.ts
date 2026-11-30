import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, errorMessage } from '../../core/api.service';
import { friendlyDate, monthsToText } from '../../core/format';
import { Loan } from '../../core/models';

/** Starting interest rate (p.a.) for each loan type, used for the EMI estimate. */
const RATES: Record<string, number> = {
  'Personal Loan': 10.99,
  'Home Loan': 8.75,
  'Education Loan': 9.5,
  'Vehicle Loan': 9.25,
  'Business Loan': 11.5,
};

@Component({
  selector: 'app-loans',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './loans.component.html',
})
export class LoansComponent implements OnInit {
  private api = inject(ApiService);

  loanTypes = Object.keys(RATES);
  tenures = [12, 24, 36, 48, 60, 84, 120, 180, 240];
  loans: Loan[] = [];
  loanType = 'Personal Loan';
  amount: number | null = 200000;
  tenureMonths = 36;
  message = '';
  error = '';
  busy = false;

  when = (iso: string) => friendlyDate(iso);
  tenureText = monthsToText;

  get rate() {
    return RATES[this.loanType];
  }

  /** Standard reducing-balance EMI formula. */
  get emi(): number | null {
    if (!this.amount || this.amount < 1000) return null;
    const r = this.rate / 12 / 100;
    const n = this.tenureMonths;
    return (this.amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  get totalInterest(): number | null {
    return this.emi === null ? null : this.emi * this.tenureMonths - this.amount!;
  }

  statusLabel(status: string) {
    return status === 'SUBMITTED' ? 'Under review' : status.charAt(0) + status.slice(1).toLowerCase();
  }

  ngOnInit() {
    this.load();
  }

  submit() {
    this.busy = true;
    this.message = this.error = '';
    const body = { loanType: this.loanType, amount: this.amount!, tenureMonths: this.tenureMonths };

    this.api.applyLoan(body).subscribe({
      next: () => {
        this.message = "We've received your application. Our team will review it and get back to you within 2 working days.";
        this.busy = false;
        this.load();
      },
      error: (e: HttpErrorResponse) => {
        this.error = errorMessage(e);
        this.busy = false;
      },
    });
  }

  private load() {
    this.api.loans().subscribe((loans) => (this.loans = loans));
  }
}
