import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
<nav>
<h1>Mi Tienda Tech</h1>
<div class="badge">🛒 Ítems: {{ cartService.cartItems().length }} |
Total: {{ cartService.totalPrice() | currency }}
</div>
</nav>
`
})
export class NavbarComponent {
  public cartService = inject(CartService);
}