import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { LucideSearch } from '@lucide/angular';
import {MatBadgeModule} from '@angular/material/badge';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { LucideShoppingCart } from '@lucide/angular';
import { Login } from '../login/login';
import { Router } from '@angular/router';
import { Logout } from '../logout/logout';
import { Navbar } from '../services/navbar';
import { Viewrestaurant } from '../viewrestaurant/viewrestaurant';
import { CartService } from '../service/cart.service';



@Component({
  imports: [LucideSearch, MatBadgeModule, MatIconModule, MatButtonModule, LucideShoppingCart],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header implements OnInit {

  cartService = inject(CartService);
    constructor(
      private dialog: MatDialog,
      private router: Router,
      private navbarService: Navbar,
      private changeDetector: ChangeDetectorRef
    ) {}
    userData:any;

ngOnInit() {
  this.loadUserData();

  this.navbarService.refresh$.subscribe(() => {
    this.loadUserData();
    this.changeDetector.markForCheck();
  });

  // console.log(this.cartService.cartCount())
}

loadUserData() {
  if (typeof window !== 'undefined') {
    const savedData = localStorage.getItem('userData');

    if (savedData) {
      this.userData = JSON.parse(savedData);
    } else {
      this.userData = null;
    }
  }
}



  count=0

    openDialog() {
    this.dialog.open(Login);
  }
  home(){
    this.router.navigateByUrl('/')
  }
  logout(){
    this.dialog.open(Logout);
  }


}
