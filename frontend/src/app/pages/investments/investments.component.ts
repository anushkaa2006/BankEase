import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from '../../core/api.service';
import { Product } from '../../core/models';

@Component({
  selector: 'app-investments',
  standalone: true,
  imports: [],
  templateUrl: './investments.component.html',
})
export class InvestmentsComponent implements OnInit {
  private api = inject(ApiService);
  products: Product[] = [];
  loaded = false;

  ngOnInit() {
    this.api.products().subscribe({
      next: (products) => {
        this.products = products;
        this.loaded = true;
      },
      error: () => (this.loaded = true),
    });
  }

  riskClass(risk: string) {
    return risk.toLowerCase();
  }
}
