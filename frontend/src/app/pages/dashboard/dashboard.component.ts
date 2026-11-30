import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { firstName, formatAccount, greeting } from '../../core/format';
import { Dashboard } from '../../core/models';
import { IconComponent } from '../../shared/icon.component';
import { TransactionTableComponent } from '../../shared/transaction-table.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, IconComponent, TransactionTableComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);

  data?: Dashboard;
  failed = false;
  copied = false;
  greeting = greeting();
  month = new Date().toLocaleDateString('en-IN', { month: 'long' });

  firstName = firstName;
  account = formatAccount;

  ngOnInit() {
    this.api.dashboard().subscribe({
      next: (data) => (this.data = data),
      error: () => (this.failed = true),
    });
  }

  copyAccount() {
    if (!this.data) return;
    navigator.clipboard?.writeText(this.data.accountNumber).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }
}
