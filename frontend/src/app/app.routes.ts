import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { LayoutComponent } from './layout/layout.component';
import { BillsComponent } from './pages/bills/bills.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { InvestmentsComponent } from './pages/investments/investments.component';
import { LoansComponent } from './pages/loans/loans.component';
import { LoginComponent } from './pages/login/login.component';
import { TransactionsComponent } from './pages/transactions/transactions.component';
import { TransferComponent } from './pages/transfer/transfer.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard], // everything below needs a login
    children: [
      { path: '', component: DashboardComponent },
      { path: 'transfer', component: TransferComponent },
      { path: 'bills', component: BillsComponent },
      { path: 'loans', component: LoansComponent },
      { path: 'investments', component: InvestmentsComponent },
      { path: 'transactions', component: TransactionsComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
