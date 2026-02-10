import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovieService } from '../../../../core/services/movie';

interface CarouselMovie {
  id: number;
  title: string;
  posterUrl: string;
  badge?: string;
  ageRating: number;
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements OnInit, OnDestroy {
  currentIndex = 0;
  autoPlayInterval: any;

  // Initialize with default data to prevent "undefined" errors immediately
  movies: CarouselMovie[] = [
    {
      id: 1,
      title: 'Üvöltő szelek',
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BYjA0ZjYyYzUtZTJlZC00MzIxLWI2YzItNDkzMjFhMGFhNGFhXkEyXkFqcGc@._V1_.jpg',
      badge: 'Hamarosan',
      ageRating: 4
    },
    {
      id: 2,
      title: 'Iram',
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzJlNzMwZTYtOWYzYy00NDllLTk5MjMtZjRlNTVmNWQzNDIwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      badge: 'Hamarosan',
      ageRating: 4
    },
    {
      id: 3,
      title: 'Elli és a szörnycsapat',
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BOTE1YzI0NTUtZWU4Ni00ZWFjLTljODEtOTI2NGFhOTc0OTU5XkEyXkFqcGc@._V1_.jpg',
      badge: 'Hamarosan',
      ageRating: 2
    },
    {
      id: 4,
      title: 'Marakuda legendája',
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjQyZmE3ZDYtZmFkNi00MDEzLTgzNDMtZTAwZWVjZmYyMjI4XkEyXkFqcGc@._V1_.jpg',
      badge: 'Hamarosan',
      ageRating: 2
    },
    {
      id: 5,
      title: 'Itt érzem magam otthon',
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzBkNDczMjktMjA5Mi00MmJlLWE4ZTctMjE1OTBiYmYyMGZiXkEyXkFqcGc@._V1_.jpg',
      badge: 'Hamarosan',
      ageRating: 3
    }
  ];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.startAutoPlay();
    this.loadMovies();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  loadMovies(): void {
    this.movieService.getCurrentMovies().subscribe({
      next: (response: any) => {
        const data = Array.isArray(response) ? response : (response.data || []);
        if (data && data.length > 0) {
          this.movies = data.slice(0, 5).map((m: any) => ({
            id: m.id,
            title: m.title,
            posterUrl: m.posterUrl || m.poster_image,
            badge: m.isPremiere ? 'Premier' : (!m.isCurrentlyShowing ? 'Hamarosan' : undefined),
            ageRating: m.ageRating || m.age_rating || 0
          }));
          this.currentIndex = 0; // Reset index to be safe after data reload
        }
      },
      error: (err) => {
        console.error('Failed to load hero movies, keeping default:', err);
      }
    });
  }

  get visibleMovies(): CarouselMovie[] {
    if (!this.movies || this.movies.length === 0) {
        return [];
    }
    const result: CarouselMovie[] = [];
    for (let i = 0; i < 5; i++) {
        // Ensure index is always valid and within bounds
        const index = (this.currentIndex + i) % this.movies.length;
        if (this.movies[index]) {
            result.push(this.movies[index]);
        } else {
             // Fallback to first movie if something goes wrong with indexing
             // If even first movie is missing, we shouldn't push anything
             if (this.movies[0]) {
                result.push(this.movies[0]);
             }
        }
    }
    return result.filter(m => !!m); // Final filter to remove any undefined values
  }

  nextSlide(): void {
    if (this.movies.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % this.movies.length;
      this.resetAutoPlay();
    }
  }

  prevSlide(): void {
    if (this.movies.length > 0) {
      this.currentIndex = (this.currentIndex - 1 + this.movies.length) % this.movies.length;
      this.resetAutoPlay();
    }
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.resetAutoPlay();
  }

  startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }

  resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
