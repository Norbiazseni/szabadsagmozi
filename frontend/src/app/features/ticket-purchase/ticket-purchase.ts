import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ScreeningService } from '../../core/services/screening';
import { TicketService } from '../../core/services/ticket';
import { Screening } from '../../core/models/screening.model';
import { TicketReservation } from '../../core/models/ticket.model';

interface Seat {
  row: string;
  number: number;
  isAvailable: boolean;
  isSelected: boolean;
  price: number;
}

@Component({
  selector: 'app-ticket-purchase',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-purchase.html',
  styleUrl: './ticket-purchase.css',
})
export class TicketPurchase implements OnInit {
  screening: Screening | null = null;
  seats: Seat[][] = [];
  selectedSeats: Seat[] = [];
  isLoading = true;
  
  // Customer info
  customerName = '';
  customerEmail = '';
  customerPhone = '';
  
  // Ticket types
  adultTickets = 0;
  studentTickets = 0;
  childTickets = 0;
  
  step = 1; // 1: seat selection, 2: customer info, 3: payment
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private screeningService: ScreeningService,
    private ticketService: TicketService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const screeningId = +params['screeningId'];
      if (screeningId) {
        this.loadScreening(screeningId);
      }
    });
  }

  loadScreening(id: number): void {
    this.isLoading = true;
    this.screeningService.getScreeningById(id).subscribe({
      next: (screening: Screening) => {
        this.screening = screening;
        this.generateSeats();
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading screening:', err);
        this.loadMockScreening(id);
      }
    });
  }

  loadMockScreening(id: number): void {
    this.screening = {
      id: id,
      movieId: 1,
      date: new Date('2026-02-06'),
      startTime: '17:00',
      endTime: '19:00',
      availableSeats: 45,
      totalSeats: 50,
      price: 1500,
      movie: {
        id: 1,
        title: 'Mesterséges kegyelem',
        description: 'A jövőben is lesznek gyilkosok...',
        posterUrl: 'https://via.placeholder.com/300x450/667eea/ffffff?text=Film',
        ageRating: 4,
        duration: 120,
        genre: 'Sci-Fi, Thriller',
        director: 'Chris Pratt',
        cast: ['Chris Pratt'],
        isCurrentlyShowing: true,
        isPremiere: false
      }
    };
    this.generateSeats();
    this.isLoading = false;
  }

  generateSeats(): void {
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seatsPerRow = 10;
    
    this.seats = rows.map(row => {
      return Array.from({ length: seatsPerRow }, (_, i) => ({
        row,
        number: i + 1,
        isAvailable: Math.random() > 0.2, // 80% available
        isSelected: false,
        price: this.screening?.price || 1500
      }));
    });
  }

  selectSeat(seat: Seat): void {
    if (!seat.isAvailable) return;
    
    seat.isSelected = !seat.isSelected;
    
    if (seat.isSelected) {
      this.selectedSeats.push(seat);
    } else {
      this.selectedSeats = this.selectedSeats.filter(s => s !== seat);
    }
  }

  getSeatLabel(seat: Seat): string {
    return `${seat.row}${seat.number}`;
  }

  getTotalPrice(): number {
    return this.selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  }

  canProceedToCustomerInfo(): boolean {
    return this.selectedSeats.length > 0;
  }

  canProceedToPayment(): boolean {
    return this.customerName.length > 0 && 
           this.customerEmail.length > 0 && 
           this.validateEmail(this.customerEmail);
  }

  validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  nextStep(): void {
    if (this.step === 1 && this.canProceedToCustomerInfo()) {
      this.step = 2;
    } else if (this.step === 2 && this.canProceedToPayment()) {
      this.step = 3;
    }
  }

  previousStep(): void {
    if (this.step > 1) {
      this.step--;
    }
  }

  submitReservation(): void {
    if (!this.screening || !this.canProceedToPayment()) return;

    const reservation: TicketReservation = {
      screeningId: this.screening.id,
      tickets: this.selectedSeats.map(seat => ({
        screeningId: this.screening!.id,
        seatNumber: this.getSeatLabel(seat),
        price: seat.price,
        ticketType: 'adult' // TODO: Handle different ticket types
      })),
      customerName: this.customerName,
      customerEmail: this.customerEmail
    };

    this.ticketService.createReservation(reservation).subscribe({
      next: (response: any) => {
        // Redirect to payment or confirmation
        alert('Foglalás sikeres! Email-ben elküldtük a részleteket.');
        this.router.navigate(['/']);
      },
      error: (err: any) => {
        console.error('Reservation error:', err);
        console.error('Validation errors:', err.error?.errors);
        if (err.error?.errors) {
          const errorMessages = Object.entries(err.error.errors)
            .map(([field, messages]: [string, any]) => `${field}: ${messages.join(', ')}`)
            .join('\n');
          alert('Validációs hibák:\n' + errorMessages);
        } else {
          alert('Hiba történt a foglalás során. Kérjük próbálja újra!');
        }
      }
    });
  }

  cancel(): void {
    if (confirm('Biztosan megszakítja a foglalást?')) {
      this.router.navigate(['/musor']);
    }
  }
}
