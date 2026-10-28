import { Component } from '@angular/core';
import { LucideMapPin } from '@lucide/angular';
import { LucideSearch } from '@lucide/angular';
import {MatBadgeModule} from '@angular/material/badge';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';


@Component({
  imports: [LucideMapPin,LucideSearch,MatBadgeModule,MatIconModule,MatButtonModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  count=0

}
