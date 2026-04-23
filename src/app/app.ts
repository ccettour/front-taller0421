import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { ProductListComponent } from './components/product-list/product-list';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, ProductListComponent],
  template: `
<app-navbar />
<main class="container">
<app-product-list />
</main>
`
}) export class AppComponent { }