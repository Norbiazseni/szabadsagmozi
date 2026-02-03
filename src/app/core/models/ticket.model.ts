export interface Ticket {
  id?: number;
  screeningId: number;
  seatNumber: string;
  price: number;
  ticketType: 'adult' | 'student' | 'child';
}

export interface TicketReservation {
  screeningId: number;
  tickets: Ticket[];
  customerName: string;
  customerEmail: string;
}