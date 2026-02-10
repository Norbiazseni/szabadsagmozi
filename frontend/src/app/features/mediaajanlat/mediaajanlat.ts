import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mediaajanlat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mediaajanlat.html',
  styleUrl: './mediaajanlat.css'
})
export class Mediaajanlat {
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
