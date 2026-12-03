import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Navbar } from '../services/navbar';

@Component({
  imports: [],
  selector: 'app-logout',
  styleUrl: './logout.scss',
  templateUrl: './logout.html',
})
export class Logout {
  constructor(private dialogRef: MatDialogRef<Logout>, private navbarService: Navbar){}
  close() {
    this.dialogRef.close();
  }
  
  logout(){
    localStorage.clear();
    sessionStorage.clear();
   this.dialogRef.close();
   this.navbarService.refreshNavbar();

  }
}
