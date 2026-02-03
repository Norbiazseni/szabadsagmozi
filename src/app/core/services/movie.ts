import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';
import { Movie, MovieListResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  constructor(private api: ApiService) { }

  getAllMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('movies');
  }

  getCurrentMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('movies/current');
  }

  getUpcomingMovies(): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('movies/upcoming');
  }

  getMovieById(id: number): Observable<Movie> {
    return this.api.get<Movie>(`movies/${id}`);
  }

  searchMovies(query: string): Observable<MovieListResponse> {
    return this.api.get<MovieListResponse>('movies/search', { q: query });
  }
}