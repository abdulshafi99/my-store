import { Injectable } from '@angular/core';
import { Product } from '../products';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  items$ = new BehaviorSubject<Product[]>([]);

  get items(): Product[] {
    return this.items$.value;
  }

  constructor(private http: HttpClient) {}

  addItem(product: Product) {
    if (!this.items.find((item) => item.id === product.id)) {
      this.items$.next([...this.items, product]);
    }

  }

  deleteItem(product: Product) {
    const items = this.items.filter((item) => item.id !== product.id);
    this.items$.next([...this.items]); 
  }

  getItems() {
    return this.items;
  }

  clearItems() {
    this.items$.next([]); 
  }

  getShippingPrices(): Observable<{ type: string; price: number }[]> {
    return this.http
      .get<{ 
        type: string; 
        price: number 
      }[]>(
      '../assets/shipping.json',
    );
  }
}
