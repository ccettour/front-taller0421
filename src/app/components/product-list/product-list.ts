import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { StockService } from '../../services/stock-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h2>Catálogo</h2>
  <div class="grid">
    @for (product of stockService.products(); track product.id) {
    <div class="card">
    <h3>{{ product.name }}</h3>
    <p>Precio: {{ product.price | currency }}</p>
    <p>Stock disponible: {{ product.stock }}</p>
    <button
    [disabled]="!cartService.isStockAvailable()(product.id)"
    (click)="cartService.addToCart(product)">
    {{ cartService.isStockAvailable()(product.id) ? 'Agregar' : 'Sin Stock' }}
    </button>
    </div>
    }
  </div>
`
})
export class ProductListComponent {
  public cartService = inject(CartService);
  public stockService = inject(StockService);
  ngOnInit() {
  this.stockService.loadProducts();
}
}