import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-teremberles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teremberles.html',
  styleUrl: './teremberles.css'
})
export class Teremberles {
  formData = {
    name: '',
    email: '',
    phone: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    // TODO: Implement form submission logic
  }
}
