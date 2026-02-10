import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api';
import { Movie, MovieListResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  constructor(private api: ApiService) { }

  getAllMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('films');
  }

  getCurrentMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('films');
  }

  getUpcomingMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('films');
  }

  getMovieById(id: number): Observable<Movie> {
    return this.api.get<any>(`films/${id}`).pipe(
      map(film => this.mapFilmToMovie(film))
    );
  }

  searchMovies(query: string): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('films/search', { q: query });
  }

  private mapFilmToMovie(film: any): Movie {
    return {
      id: film.id,
      title: film.title,
      description: film.description || '',
      posterUrl: film.poster_image || '',
      ageRating: film.age_rating || 0,
      duration: film.duration,
      genre: film.genre || '',
      director: film.director || '',
      cast: [], // Backend doesn't have cast field
      isCurrentlyShowing: film.is_active !== false,
      isPremiere: film.is_premiere || false,
      releaseDate: film.release_date ? new Date(film.release_date) : new Date(),
      trailer: film.trailer_url || ''
    };
  }
}