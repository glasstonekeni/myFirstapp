import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Navbar } from '../services/navbar';

@Component({
  imports: [ReactiveFormsModule, MatIconModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  validationForm!: FormGroup;

  constructor(
    private dialogRef: MatDialogRef<Login>,
    private fb: FormBuilder,
    private navbarService: Navbar
  ) {
    this.validationForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mobilenumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  closeDialog() {
    this.dialogRef.close();
  }

  submitForm() {
    if (this.validationForm.valid) {
      alert('Login successful!');

      const formData = this.validationForm.value;

      localStorage.setItem('userData', JSON.stringify(formData));
      sessionStorage.setItem('session', JSON.stringify(formData));

      this.navbarService.refreshNavbar();
      this.dialogRef.close();

    } else {
      this.validationForm.markAllAsTouched();
      alert('Please enter valid details');
    }
  }
}