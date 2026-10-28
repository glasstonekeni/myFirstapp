import { Component } from '@angular/core';
import { Hero } from '../hero/hero';

@Component({
  imports: [Hero],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
  btn(){
    alert("fghjk")
  }
}
