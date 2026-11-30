import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AuthService } from '../core/auth.service';
import { initials } from '../core/format';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, IconComponent],
  templateUrl: './layout.component.html',
})
export class LayoutComponent implements OnInit {
  auth = inject(AuthService);
  private api = inject(ApiService);

  name = '';
  initials = '';
  year = new Date().getFullYear();

  links = [
    { path: '/', label: 'Overview', icon: 'home' },
    { path: '/transfer', label: 'Send money', icon: 'send' },
    { path: '/bills', label: 'Pay bills', icon: 'bill' },
    { path: '/loans', label: 'Loans', icon: 'loan' },
    { path: '/investments', label: 'Invest', icon: 'growth' },
    { path: '/transactions', label: 'Statement', icon: 'list' },
  ];

  ngOnInit() {
    this.api.dashboard().subscribe((d) => {
      this.name = d.fullName;
      this.initials = initials(d.fullName);
    });
  }
}
