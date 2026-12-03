import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Navbar {

  refresh$ = new Subject<void>();

  refreshNavbar() {
    this.refresh$.next();
  }
}