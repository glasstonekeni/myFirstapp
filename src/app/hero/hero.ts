import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  imports: [MatButtonModule, MatCardModule,CommonModule,MatIconModule],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  constructor(private router: Router){}
  view(id:number){
    this.router.navigate(['restaurantdetails', id])
  }
  product=[
    {
      id:1,
      image:"biriyanii.jpg",
      cardtitle:"Aachi Biryani House Biryani, ",
      delivery:"South Indian",
      free:"Free Delivery",
      min:"Min ₹199"
    },
    {
      id:2,
      image:"pizzalogo.jpg",
      cardtitle:"Pizza Hut",
      delivery:"Pizza, Fast Food",
      free:"Free Delivery",
      min:"Min ₹249"
    },
    {
      id:3,
      image:"ariyalogo.jpg",
      cardtitle:"Ariya Bhavan",
      delivery:"South Indian, Chinese",
      free:"Free Delivery",
      min:"Min ₹149"
    },
    {
      id:4,
      image:"kinglogo.jpg",
      cardtitle:"Burger King,",
      delivery:"Fast Food",
      free:"Free Delivery",
      min:"Min ₹199"
    },
    {
      id:5,
      image:"seafoodlogo.jpg",
      cardtitle:"Sea Food Corner",
      delivery:"Sea Food, Indian",
      free:"Free Delivery",
      min:"Min ₹249"
    }

  ]
  viewbiryanitypes(id: number,name:any) {
    this.router.navigate(['/biryanitypes',name]);
 
}

  menu=[
    {
      id:11,
      foodname:"biriyani",
      foodimage:"biri.png"
    },
    {
      id:12,
      foodname:"South Indian",
      foodimage:"dd1.webp"
    },
    {
      id:13,
      foodname:"Chinese",
      foodimage:"noo.png"
    },
    {
      id:14,
      foodname:"cake",
      foodimage:"cake.png"
    },
    {
      id:15,
      foodname:"Sea Foods",
      foodimage:"ral.png"
    },
    {
      id:16,
      foodname:"Pizza",
      foodimage:"pizza.png"
    },
    {
      id:17,
      foodname:"Desert",
      foodimage:"desert.png"
    }
  ]
  hotel=[
    {
      offer:"bann1.png",
    },
    {
      offer:"ban3.webp",
    },
    {
      offer:"bann2.png",
    }
  ]

}
