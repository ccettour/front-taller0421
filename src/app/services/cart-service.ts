import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { StockService } from './stock-service';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private stockService = inject(StockService);
  // signal(): El estado base escribible
  cartItems = signal<CartItem[]>(JSON.parse(localStorage.getItem('cart') || '[]'));
  // computed(): Valores derivados (memoización y glitch-free)
  totalPrice = computed(() =>
    this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );
  // computed() CRUZADO: Valida contra el StockService en tiempo real
  isStockAvailable = computed(() => (productId: number) => {
    const product = this.stockService.products().find(p => p.id === productId);
    return product ? product.stock > 0 : false;
  });

  constructor() {
    // effect(): Persistencia automática (Reacción)
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.cartItems()));
    });
  }
  
  addToCart(product: any) {
    this.cartItems.update(items => [...items, { ...product, quantity: 1 }]);
    this.stockService.updateStock(product.id, -1);
  }
}