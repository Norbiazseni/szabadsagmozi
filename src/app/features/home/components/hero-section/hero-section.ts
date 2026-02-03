import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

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
export class HeroSection implements OnInit {
  currentIndex = 0;
  autoPlayInterval: any;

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

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  get visibleMovies(): CarouselMovie[] {
    const movies = [];
    for (let i = 0; i < 5; i++) {
      const index = (this.currentIndex + i) % this.movies.length;
      movies.push(this.movies[index]);
    }
    return movies;
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.movies.length;
    this.resetAutoPlay();
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.movies.length) % this.movies.length;
    this.resetAutoPlay();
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
