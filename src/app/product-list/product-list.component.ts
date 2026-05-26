import { Component } from '@angular/core';
import { generateProducts, Product } from '../products';
import { ProductsService } from '../services/products.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products!: Product[];

  constructor(private productsService: ProductsService) {
    this.products = this.productsService.products;
    console.log('products: ', this.products);
  }


  share($event: Event) {
    console.log('event:', $event);
    const target = $event.currentTarget as HTMLElement;
    console.log('target.dataset: ', target.dataset);
    console.log('name: ', target.dataset['name']);
  }

  onNotifiy(product: Product) {
    console.log('onNotifiy product: ', product);
  }
}
