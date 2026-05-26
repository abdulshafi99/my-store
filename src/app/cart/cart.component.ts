// angular core
import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';

// services
import { CartService } from '../services/cart.service';

// intefaces
import { Product } from '../products';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  items!: Product[];

  checkoutForm = this.formBuilder.group({
    name: '',
    address: ''
  })

  constructor(
    private cartService: CartService,
    private formBuilder: FormBuilder
  ) {
    this.cartService.items$.subscribe({
      next: res => {
        this.items = res;
      },
      error: err => {
        console.error(err);
      }
    })
  }

  onSubmit($event: Event) {
    console.log('event: ', $event);
    this.cartService.clearItems();
    console.log('items: ', this.items);
    // Todo: add an angular materil tostter
    console.warn('Your order has been submitted', this.checkoutForm.value);

    this.checkoutForm.reset();
    
  }
}
