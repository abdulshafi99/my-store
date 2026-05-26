import { Injectable } from '@angular/core';
import { generateProducts, Product } from '../products';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  products!: Product[];

  constructor() { 

    this.products = generateProducts(10);
  }
}
