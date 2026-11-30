import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService, errorMessage } from '../../core/api.service';
import { TransferReceipt } from '../../core/models';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './transfer.component.html',
})
export class TransferComponent implements OnInit {
  private api = inject(ApiService);

  balance = 0;
  recipientAccount = '';
  amount: number | null = null;
  note = '';
  reviewing = false;
  receipt?: TransferReceipt;
  error = '';
  busy = false;

  ngOnInit() {
    this.loadBalance();
  }

  review() {
    this.error = '';
    if (this.amount! > this.balance) {
      this.error = `You only have ${this.balance.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} available.`;
      return;
    }
    this.reviewing = true;
  }

  confirm() {
    this.busy = true;
    this.error = '';
    const body = { recipientAccount: this.recipientAccount, amount: this.amount!, note: this.note };

    this.api.transfer(body).subscribe({
      next: (receipt) => {
        this.receipt = receipt;
        this.reviewing = false;
        this.busy = false;
        this.recipientAccount = '';
        this.amount = null;
        this.note = '';
        this.loadBalance();
      },
      error: (e: HttpErrorResponse) => {
        this.error = errorMessage(e);
        this.reviewing = false;
        this.busy = false;
      },
    });
  }

  another() {
    this.receipt = undefined;
  }

  private loadBalance() {
    this.api.dashboard().subscribe((data) => (this.balance = data.balance));
  }
}
