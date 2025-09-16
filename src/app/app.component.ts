import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  products = [
    {name:"Bluetooth Speaker", price: 3700, stock: 113},
    {name:"Power Bank", price: 2850, stock: 37},
    {name:"Mechanical Keyboard", price: 9279, stock: 0},
    {name:"Monitor", price: 14999, stock: 147},
    {name:"Headphones (Noise-Cancelling)", price: 8600, stock: 89},
    {name:"Wireless Mouse", price: 3230, stock: 84},
    {name:"Desktop PC", price: 72300, stock: 183}
  ];

  cart: any[] = [];

  searchQuery: string = '';
  suggestions: any[] = [];

  constructor(private router: Router) {}

  addToCart(product: any) {
    if (product.stock > 0) {
      this.cart.push(product);
      product.stock--;
    }
  }

  removeFromCart(index: number) {
    const item = this.cart[index];
    item.stock++;
    this.cart.splice(index, 1);
  }

  updateSuggestions() {
    const query = this.searchQuery.toLowerCase();
    this.suggestions = query
      ? this.products.filter(p => p.name.toLowerCase().includes(query))
      : [];
  }

  goToProduct(product: any) {
    const index = this.products.indexOf(product);
    this.router.navigate(['/products', index]);
    this.searchQuery = '';
    this.suggestions = [];
  }
}
