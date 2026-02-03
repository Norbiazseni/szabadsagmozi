import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie';
import { ScreeningService } from '../../core/services/screening';
import { Movie } from '../../core/models/movie.model';
import { Screening } from '../../core/models/screening.model';
import { AgeRatingIcon } from '../../shared/components/age-rating-icon/age-rating-icon';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule, RouterLink, AgeRatingIcon],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails implements OnInit {
  movie: Movie | null = null;
  screenings: Screening[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private screeningService: ScreeningService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const movieId = +params['id'];
      if (movieId) {
        this.loadMovie(movieId);
        this.loadScreenings(movieId);
      }
    });
  }

  loadMovie(id: number): void {
    this.isLoading = true;
    // Use mock data directly for now (no backend)
    this.loadMockMovie(id);
    this.loadMockScreenings(id);
    
    // Uncomment when backend is available:
    /*
    this.movieService.getMovieById(id).subscribe({
      next: (movie: Movie) => {
        this.movie = movie;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading movie:', err);
        this.error = 'Hiba történt a film betöltése során.';
        this.isLoading = false;
        this.loadMockMovie(id);
      }
    });
    */
  }

  loadScreenings(movieId: number): void {
    this.screeningService.getScreeningsByMovie(movieId).subscribe({
      next: (screenings: Screening[]) => {
        this.screenings = screenings;
      },
      error: (err: any) => {
        console.error('Error loading screenings:', err);
        this.loadMockScreenings(movieId);
      }
    });
  }

  loadMockMovie(id: number): void {
    this.movie = {
      id: id,
      title: 'Mesterséges kegyelem',
      description: 'A jövőben is lesznek gyilkosok. És lesznek zsaruk. De az utóbbiak egyre kevesebben. Mert a munkájukat átveszi a Mercy Bíróság, ami egyszerre büntető- és igazságszolgáltató rendszer.',
      posterUrl: 'https://via.placeholder.com/300x450/667eea/ffffff?text=Mesterseges+kegyelem',
      ageRating: 4,
      duration: 120,
      genre: 'Sci-Fi, Thriller',
      director: 'Chris Pratt',
      cast: ['Chris Pratt', 'Rebecca Ferguson', 'Annabelle Wallis'],
      isCurrentlyShowing: true,
      isPremiere: false,
      releaseDate: new Date('2026-02-01'),
      trailer: 'https://www.youtube.com/watch?v=example'
    };
    this.isLoading = false;
  }

  loadMockScreenings(movieId: number): void {
    this.screenings = [
      {
        id: 1,
        movieId: movieId,
        date: new Date('2026-02-06'),
        startTime: '17:00',
        endTime: '19:00',
        availableSeats: 45,
        totalSeats: 50,
        price: 1500
      },
      {
        id: 2,
        movieId: movieId,
        date: new Date('2026-02-07'),
        startTime: '19:30',
        endTime: '21:30',
        availableSeats: 38,
        totalSeats: 50,
        price: 1500
      }
    ];
  }

  groupScreeningsByDate() {
    const grouped = new Map<string, Screening[]>();
    
    this.screenings.forEach(screening => {
      const dateKey = screening.date.toISOString().split('T')[0];
      if (!grouped.has(dateKey)) {
        grouped.set(dateKey, []);
      }
      grouped.get(dateKey)!.push(screening);
    });

    return Array.from(grouped.entries()).map(([date, screenings]) => ({
      date: new Date(date),
      screenings
    }));
  }
}
