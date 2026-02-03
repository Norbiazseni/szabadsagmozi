import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScreeningService } from '../../core/services/screening';
import { Screening, ScreeningByDate } from '../../core/models/screening.model';
import { AgeRatingIcon } from '../../shared/components/age-rating-icon/age-rating-icon';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule, RouterLink, AgeRatingIcon],
  templateUrl: './schedule.html',
  styleUrl: './schedule.css',
})
export class Schedule implements OnInit {
  availableDates: Date[] = [];
  selectedDate: Date = new Date();
  selectedDateScreenings: Screening[] = [];
  isLoading = true;
  isFirstWeek = true;
  
  constructor(private screeningService: ScreeningService) {}

  ngOnInit(): void {
    this.generateAvailableDates();
    this.loadScreenings();
  }

  generateAvailableDates(): void {
    const today = new Date();
    this.availableDates = [];
    
    // Generate next 14 days
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      this.availableDates.push(date);
    }
    
    this.selectedDate = this.availableDates[0];
  }

  loadScreenings(): void {
    this.isLoading = true;
    const dateStr = this.selectedDate.toISOString().split('T')[0];
    
    this.screeningService.getScreeningsByDate(dateStr).subscribe({
      next: (screeningData: ScreeningByDate) => {
        this.selectedDateScreenings = screeningData.screenings || [];
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading screenings:', err);
        this.loadMockScreenings();
        this.isLoading = false;
      }
    });
  }

  updateSelectedDateScreenings(screenings: ScreeningByDate[]): void {
    const selectedDateStr = this.selectedDate.toISOString().split('T')[0];
    const dateScreening = screenings.find(s => s.date === selectedDateStr);
    this.selectedDateScreenings = dateScreening ? dateScreening.screenings : [];
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
    this.loadScreenings();
  }

  isSelectedDate(date: Date): boolean {
    return date.toDateString() === this.selectedDate.toDateString();
  }

  hasPremiereOnDate(date: Date): boolean {
    // Check if any movie has premiere on this date
    return false; // TODO: Implement premiere detection
  }

  getDayName(date: Date): string {
    const days = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'];
    return days[date.getDay()];
  }

  previousWeek(): void {
    // Navigate to previous week
    const firstDate = new Date(this.availableDates[0]);
    firstDate.setDate(firstDate.getDate() - 7);
    this.generateAvailableDatesFrom(firstDate);
    this.loadScreenings();
  }

  nextWeek(): void {
    // Navigate to next week
    const firstDate = new Date(this.availableDates[0]);
    firstDate.setDate(firstDate.getDate() + 7);
    this.generateAvailableDatesFrom(firstDate);
    this.isFirstWeek = false;
    this.loadScreenings();
  }

  generateAvailableDatesFrom(startDate: Date): void {
    this.availableDates = [];
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      this.availableDates.push(date);
    }
    
    this.selectedDate = this.availableDates[0];
  }

  loadMockScreenings(): void {
    // Mock data for development
    const mockScreenings: Screening[] = [
      {
        id: 1,
        movieId: 1,
        date: new Date(this.selectedDate),
        startTime: '17:00',
        endTime: '19:00',
        availableSeats: 45,
        totalSeats: 50,
        price: 1500,
        movie: {
          id: 1,
          title: 'Mesterséges kegyelem',
          description: 'A jövőben is lesznek gyilkosok...',
          posterUrl: 'https://via.placeholder.com/216x320/667eea/ffffff?text=Mesterseges+kegyelem',
          ageRating: 4,
          duration: 120,
          genre: 'Sci-Fi, Thriller',
          director: 'Chris Pratt',
          cast: ['Chris Pratt', 'Rebecca Ferguson'],
          isCurrentlyShowing: true,
          isPremiere: false
        }
      },
      {
        id: 2,
        movieId: 2,
        date: new Date(this.selectedDate),
        startTime: '19:30',
        endTime: '21:45',
        availableSeats: 38,
        totalSeats: 50,
        price: 1500,
        movie: {
          id: 2,
          title: 'Nürnberg',
          description: 'A második világháború végén...',
          posterUrl: 'https://via.placeholder.com/216x320/764ba2/ffffff?text=Nurnberg',
          ageRating: 4,
          duration: 135,
          genre: 'Dráma, Történelmi',
          director: 'Unknown',
          cast: [],
          isCurrentlyShowing: true,
          isPremiere: false
        }
      }
    ];

    this.selectedDateScreenings = mockScreenings;
  }
}
