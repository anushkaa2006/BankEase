import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Transaction, isCredit } from '../../core/models';
import { IconComponent } from '../../shared/icon.component';
import { TransactionTableComponent } from '../../shared/transaction-table.component';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [FormsModule, IconComponent, TransactionTableComponent],
  templateUrl: './transactions.component.html',
})
export class TransactionsComponent implements OnInit {
  private api = inject(ApiService);

  rows: Transaction[] = [];
  loaded = false;
  filter: 'all' | 'in' | 'out' = 'all';
  search = '';

  filters = [
    { key: 'all', label: 'All' },
    { key: 'in', label: 'Money in' },
    { key: 'out', label: 'Money out' },
  ] as const;

  get visible() {
    const q = this.search.trim().toLowerCase();
    return this.rows.filter(
      (t) =>
        (this.filter === 'all' || (this.filter === 'in') === isCredit(t.type)) &&
        (!q || t.description.toLowerCase().includes(q) || t.reference.toLowerCase().includes(q)),
    );
  }

  get emptyText() {
    return this.rows.length ? 'No transactions match your search.' : 'No transactions yet.';
  }

  ngOnInit() {
    this.api.transactions().subscribe({
      next: (rows) => {
        this.rows = rows;
        this.loaded = true;
      },
      error: () => (this.loaded = true),
    });
  }
}
