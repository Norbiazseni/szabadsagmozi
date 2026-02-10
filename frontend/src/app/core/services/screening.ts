import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api';
import { Screening, ScreeningByDate } from '../models/screening.model';

@Injectable({
  providedIn: 'root'
})
export class ScreeningService {

  constructor(private api: ApiService) { }

  getAllScreenings(): Observable<Screening[]> {
    return this.api.get<any[]>('screenings').pipe(
      map(screenings => screenings.map(s => this.mapScreening(s)))
    );
  }

  getScreeningsByDate(date: string): Observable<ScreeningByDate> {
    return this.api.get<any>(`screenings/date/${date}`).pipe(
      map(response => ({
        date: response.date,
        screenings: response.screenings.map((s: any) => this.mapScreening(s))
      }))
    );
  }

  getScreeningsByMovie(movieId: number): Observable<Screening[]> {
    return this.api.get<any[]>(`screenings/movie/${movieId}`).pipe(
      map(screenings => screenings.map(s => this.mapScreening(s)))
    );
  }

  getScreeningById(id: number): Observable<Screening> {
    return this.api.get<any>(`screenings/${id}`).pipe(
      map(s => this.mapScreening(s))
    );
  }

  private mapScreening(screening: any): Screening {
    const film = screening.film || screening.movie;
    return {
      ...screening,
      movieId: screening.film_id || screening.movieId,
      movie: film ? {
        id: film.id,
        title: film.title,
        description: film.description || '',
        director: film.director || '',
        genre: film.genre || '',
        duration: film.duration,
        ageRating: film.age_rating || 0,
        posterUrl: film.poster_image || film.posterUrl || '',
        trailerUrl: film.trailer_url || film.trailerUrl || '',
        isPremiere: film.is_premiere || false,
        isActive: film.is_active !== false,
        releaseDate: film.release_date || film.releaseDate
      } : undefined
    };
  }
}