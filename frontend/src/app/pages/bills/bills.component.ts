import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, errorMessage } from '../../core/api.service';
import { friendlyDate } from '../../core/format';
import { Bill } from '../../core/models';

/** What each biller calls the number on its bill. */
const BILLERS: { name: string; field: string; hint: string }[] = [
  { name: 'Electricity', field: 'Consumer number', hint: 'Printed at the top of your bill' },
  { name: 'Water', field: 'Connection ID', hint: 'Printed at the top of your bill' },
  { name: 'Mobile recharge', field: 'Mobile number', hint: '10-digit number to recharge' },
  { name: 'Broadband', field: 'Account or username', hint: 'As shown on your latest invoice' },
  { name: 'Gas', field: 'Customer ID', hint: 'Printed on your gas card or bill' },
  { name: 'Credit card', field: 'Card number (last 4 digits)', hint: 'Only the last four digits are needed' },
];

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './bills.component.html',
})
export class BillsComponent implements OnInit {
  private api = inject(ApiService);

  billers = BILLERS;
  bills: Bill[] = [];
  biller = BILLERS[0].name;
  consumerReference = '';
  amount: number | null = null;
  message = '';
  error = '';
  busy = false;

  when = (iso: string) => friendlyDate(iso);

  get selected() {
    return this.billers.find((b) => b.name === this.biller)!;
  }

  ngOnInit() {
    this.load();
  }

  submit() {
    this.busy = true;
    this.message = this.error = '';
    const body = { biller: this.biller, consumerReference: this.consumerReference, amount: this.amount! };

    this.api.payBill(body).subscribe({
      next: (bill) => {
        this.message = `Done. ${bill.biller} bill of ${bill.amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} has been paid.`;
        this.busy = false;
        this.consumerReference = '';
        this.amount = null;
        this.load();
      },
      error: (e: HttpErrorResponse) => {
        this.error = errorMessage(e);
        this.busy = false;
      },
    });
  }

  private load() {
    this.api.bills().subscribe((bills) => (this.bills = bills));
  }
}
