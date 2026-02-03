import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';
import { TicketReservation } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  constructor(private api: ApiService) { }

  createReservation(reservation: TicketReservation): Observable<any> {
    return this.api.post('tickets/reserve', reservation);
  }

  reserveTickets(reservation: TicketReservation): Observable<any> {
    return this.api.post('tickets/reserve', reservation);
  }

  getTicketPrices(): Observable<any> {
    return this.api.get('tickets/prices');
  }
}