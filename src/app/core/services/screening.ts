import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';
import { Screening, ScreeningByDate } from '../models/screening.model';

@Injectable({
  providedIn: 'root'
})
export class ScreeningService {

  constructor(private api: ApiService) { }

  getAllScreenings(): Observable<Screening[]> {
    return this.api.get<Screening[]>('screenings');
  }

  getScreeningsByDate(date: string): Observable<ScreeningByDate> {
    return this.api.get<ScreeningByDate>(`screenings/date/${date}`);
  }

  getScreeningsByMovie(movieId: number): Observable<Screening[]> {
    return this.api.get<Screening[]>(`screenings/movie/${movieId}`);
  }

  getScreeningById(id: number): Observable<Screening> {
    return this.api.get<Screening>(`screenings/${id}`);
  }
}