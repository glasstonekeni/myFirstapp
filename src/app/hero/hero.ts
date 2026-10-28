import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  imports: [MatButtonModule, MatCardModule,CommonModule],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  product=[
    {
      cardtitle:"one",
      subtitle:"one",
      image:"img.png"
    },
      {
      cardtitle:"two",
      // image:"img.png"
    },
      {
      cardtitle:"three",
      image:"img.png"
    },
          {
      cardtitle:"two",
      image:"img.png"
    },
      {
      cardtitle:"three",
      image:"img.png"
    }

  ]
  menu=[
    {
      foodname:"biriyani",
      foodimage:"images.jpg"
    },
    {
      foodname:"idly",
      foodimage:"idly.jpg"
    },
    {
      foodname:"coke",
      foodimage:"idly.jpg"
    },
    {
      foodname:"coke",
      foodimage:"idly.jpg"
    },
    {
      foodname:"coke",
      foodimage:"idly.jpg"
    },
    {
      foodname:"coke",
      foodimage:"idly.jpg"
    }
  ]
  hotel=[
    {
      offer:"bannar.jpg",
      bannarname:"asdfghjk"
    },
    {
      offer:"bannar.jpg",
      bannarname:"asdfghjk"
    },
    {
      offer:"bannar.jpg",
      bannarname:"asdfghjk"
    }
  ]

}
