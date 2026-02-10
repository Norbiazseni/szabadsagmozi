import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-age-rating-icon',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './age-rating-icon.html',
  styleUrl: './age-rating-icon.css'
})
export class AgeRatingIcon {
  @Input() rating: number = 3; // 2, 3, 4, 5

  get ratingClass(): string {
    return `rating-${this.rating}`;
  }

  get ratingText(): string {
    const ratings: { [key: number]: string } = {
      2: '6',
      3: '12',
      4: '16',
      5: '18'
    };
    return ratings[this.rating] || '12';
  }
}