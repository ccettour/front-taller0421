import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class StockService {
  private http = inject(HttpClient);

  // Estado base: Productos con su stock actual
  products = signal<Product[]>([]);

  loadProducts() {
  this.http.get<Product[]>('http://localhost:8080/api/products')
    .subscribe({
      next: (data) => {
        this.products.set(data); // para actualizar el signal
      },
      error: (err) => {
        console.error('Error cargando productos', err);
      }
    });
}

  updateStock(productId: number, amount: number) {
    this.products.update(prods =>
      prods.map(p => p.id === productId ? { ...p, stock: p.stock + amount } : p)
    );
  }
}