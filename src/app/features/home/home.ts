import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroSection } from './components/hero-section/hero-section';
import { Movie } from '../../core/models/movie.model';
import { MovieService } from '../../core/services/movie';
import { MovieCard } from '../../shared/components/movie-card/movie-card';

interface DateInfo {
  date: Date;
  monthName: string;
  dayNumber: number;
  weekday: string;
  isPremiere: boolean;
}

interface FeaturedMovie extends Movie {
  screeningTimes?: { time: string; screeningId: number }[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroSection, MovieCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  currentMovies: Movie[] = [];
  upcomingMovies: Movie[] = [];
  featuredMovies: FeaturedMovie[] = [];
  availableDates: DateInfo[] = [];
  selectedDate: Date = new Date();
  isLoading = false;
  error: string | null = null;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    // Use mock data for now (no backend available)
    this.generateAvailableDates();
    this.loadMockData();
  }

  generateAvailableDates(): void {
    const today = new Date();
    const monthNames = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 
                       'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
    const weekdayNames = ['Vasárnap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat'];
    
    for (let i = 0; i < 10; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      this.availableDates.push({
        date: date,
        monthName: monthNames[date.getMonth()],
        dayNumber: date.getDate(),
        weekday: weekdayNames[date.getDay()],
        isPremiere: i >= 3 && i <= 6 // Mark some dates as premiere
      });
    }
    
    this.selectedDate = today;
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
    // Here you would typically reload movies for the selected date
  }

  loadMovies(): void {
    // Jelenleg műsoron lévő filmek
    this.movieService.getCurrentMovies().subscribe({
      next: (response: any) => {
        this.currentMovies = response.data;
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading current movies:', err);
        // Mock adatok fejlesztéshez
        this.loadMockData();
      }
    });

    // Hamarosan filmek
    this.movieService.getUpcomingMovies().subscribe({
      next: (response: any) => {
        this.upcomingMovies = response.data;
      },
      error: (err: any) => {
        console.error('Error loading upcoming movies:', err);
        // Mock adatok fejlesztéshez
        this.loadMockData();
      }
    });
  }

  // Mock adatok a backend nélküli teszteléshez
  loadMockData(): void {
    this.currentMovies = [
      {
        id: 1,
        title: 'Üvöltő szelek',
        description: 'Magyar thriller...',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BYjA0ZjYyYzUtZTJlZC00MzIxLWI2YzItNDkzMjFhMGFhNGFhXkEyXkFqcGc@._V1_.jpg',
        ageRating: 4,
        duration: 120,
        genre: 'Thriller, Horror',
        director: 'Magyari Róbert',
        cast: ['Eszenyi Enikő', 'Kund Ferenc'],
        isCurrentlyShowing: true,
        isPremiere: false
      },
      {
        id: 2,
        title: 'Iram',
        description: 'Akció thriller...',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzJlNzMwZTYtOWYzYy00NDllLTk5MjMtZjRlNTVmNWQzNDIwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        ageRating: 4,
        duration: 135,
        genre: 'Akció, Thriller',
        director: 'Baltasar Kormákur',
        cast: ['Jake Gyllenhaal', 'Dar Salim'],
        isCurrentlyShowing: true,
        isPremiere: false
      },
      {
        id: 3,
        title: 'Elli és a szörnycsapat',
        description: 'Animációs kaland...',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BOTE1YzI0NTUtZWU4Ni00ZWFjLTljODEtOTI2NGFhOTc0OTU5XkEyXkFqcGc@._V1_.jpg',
        ageRating: 2,
        duration: 105,
        genre: 'Animációs, Vígjáték',
        director: 'Johanna Lundberg',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false
      },
      {
        id: 4,
        title: 'Marakuda legendája',
        description: 'Animációs film...',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjQyZmE3ZDYtZmFkNi00MDEzLTgzNDMtZTAwZWVjZmYyMjI4XkEyXkFqcGc@._V1_.jpg',
        ageRating: 2,
        duration: 110,
        genre: 'Animációs, Kaland',
        director: 'László Csáki',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false
      },
      {
        id: 5,
        title: 'Itt érzem magam otthon',
        description: 'Magyar dráma...',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzBkNDczMjktMjA5Mi00MmJlLWE4ZTctMjE1OTBiYmYyMGZiXkEyXkFqcGc@._V1_.jpg',
        ageRating: 3,
        duration: 95,
        genre: 'Dráma',
        director: 'Gigor Attila',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false
      },
      {
        id: 6,
        title: 'Deníz',
        description: 'Dráma...',
        posterUrl: 'https://via.placeholder.com/300x450/667eea/ffffff?text=Deniz',
        ageRating: 4,
        duration: 120,
        genre: 'Dráma',
        director: '',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false
      }
    ];

    this.upcomingMovies = [];

    // Featured movies with screening times
    this.featuredMovies = [
      {
        id: 7,
        title: 'Mesterséges kegyelem',
        description: 'A jövőben is lesznek gyilkosok. És lesznek zsaruk. De az utóbbiak egyre kevesebben. Mert a munkájukat átveszi a Mercy Bíróság, ami egyszerre büntető- és igazságszolgáltató rendszer.',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BZGE0YWMwNzEtYzUyZi00MzNhLWExNGItOGQyZDg3ZGZjZDM3XkEyXkFqcGc@._V1_.jpg',
        ageRating: 4,
        duration: 120,
        genre: 'Sci-Fi, Thriller',
        director: 'Tim Fehlbaum',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false,
        screeningTimes: [
          { time: '17:00', screeningId: 1 }
        ]
      },
      {
        id: 8,
        title: 'Nürnberg',
        description: 'A második világháború végén élve fogatott náci vezérek többsége a történelem legfőbb náci vezetőjét és háborus bűnöst, Hermann Göringet. A szövetséges... Tovább',
        posterUrl: 'https://m.media-amazon.com/images/M/MV5BNjJjZTUxNzEtNjk0ZC00MDkyLWJhOWItZmM3NWZkMDYxZmE1XkEyXkFqcGc@._V1_.jpg',
        ageRating: 4,
        duration: 135,
        genre: 'Dráma, Történelmi',
        director: 'Ralf Westhoff',
        cast: [],
        isCurrentlyShowing: true,
        isPremiere: false,
        screeningTimes: [
          { time: '19:30', screeningId: 2 }
        ]
      }
    ];

    this.isLoading = false;
    this.error = null;
  }
}