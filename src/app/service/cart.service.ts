// cart.service.ts
import { Injectable, signal, computed } from '@angular/core';

  interface favourites  {
     id:number;
     image:String;
     cardtitle:String;
     min:string;
  }

@Injectable({
  providedIn: 'root' // Makes this a single shared instance across the whole app
})

export class CartService {
  // Store the cart items in a signal
  cartItems = signal<any[]>([]);

  // Automatically updates whenever cartItems changes
  cartCount = computed(() => this.cartItems().length);

  // {id: 1, image: '1.png', cardtitle: 'Chicken Biryani', delivery: 'Aromatic basmati rice cooked with tender chicken and spices', min: '₹199'}
  favItems = signal<favourites[]>([]);

favCount = computed(() => this.favItems().length);

addFav(data: any) {
      console.log("data recived : ",data);

  const exists = this.favItems().some(
    (x: any) => x.id === data.id
  );

  if (!exists) {
    this.favItems.update(items => [...items, data]);
  }
}

addcart(data: number) {

    if (data) {
      // Use .update() to append the new item to the existing array
      this.cartItems.update(items => [...items, data]);
    }
}


}
