import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Transaction, isCredit } from '../core/models';
import { friendlyDate } from '../core/format';
import { IconComponent } from './icon.component';

/** Used by both the overview and the transactions page. */
@Component({
  selector: 'app-transaction-table',
  standalone: true,
  imports: [CurrencyPipe, IconComponent],
  templateUrl: './transaction-table.component.html',
})
export class TransactionTableComponent {
  @Input({ required: true }) rows: Transaction[] = [];
  @Input() emptyText = 'Nothing here yet. Your activity will show up as it happens.';

  isCredit = isCredit;
  when = (iso: string) => friendlyDate(iso);
}
