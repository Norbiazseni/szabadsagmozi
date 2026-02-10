import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth';
import { environment } from '../../../environments/environment';

interface Film {
  id?: number;
  title: string;
  description: string;
  poster_image: string;
  duration: number;
  age_rating: number;
  director: string;
  genre?: string;
  trailer_url?: string;
  is_premiere?: boolean;
  is_active?: boolean;
  release_date?: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-100">
      <!-- Header -->
      <nav class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <div class="flex items-center space-x-4">
              <span class="text-sm text-gray-700">
                {{ authService.currentUser()?.name }}
              </span>
              <button
                (click)="logout()"
                class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Kijelentkezés
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <!-- Add/Edit Film Form -->
        <div class="bg-white shadow rounded-lg p-6 mb-6">
          <h2 class="text-lg font-medium mb-4">
            {{ editingFilm() ? 'Film szerkesztése' : 'Új film hozzáadása' }}
          </h2>
          <form (ngSubmit)="saveFilm()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Cím</label>
                <input
                  type="text"
                  [(ngModel)]="filmForm.title"
                  name="title"
                  required
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Rendező</label>
                <input
                  type="text"
                  [(ngModel)]="filmForm.director"
                  name="director"
                  required
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Leírás</label>
              <textarea
                [(ngModel)]="filmForm.description"
                name="description"
                rows="3"
                required
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
              ></textarea>
            </div>

            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Poszter URL</label>
                <input
                  type="url"
                  [(ngModel)]="filmForm.poster_image"
                  name="poster_image"
                  required
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Időtartam (perc)</label>
                <input
                  type="number"
                  [(ngModel)]="filmForm.duration"
                  name="duration"
                  required
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Korhatár</label>
                <input
                  type="number"
                  [(ngModel)]="filmForm.age_rating"
                  name="age_rating"
                  min="0"
                  placeholder="pl. 12"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700">Műfaj</label>
                <input
                  type="text"
                  [(ngModel)]="filmForm.genre"
                  name="genre"
                  placeholder="pl. Akció, Kaland"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700">Trailer URL</label>
                <input
                  type="url"
                  [(ngModel)]="filmForm.trailer_url"
                  name="trailer_url"
                  placeholder="YouTube vagy más videó URL"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                />
              </div>
            </div>

            <div class="flex space-x-3">
              <button
                type="submit"
                class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
              >
                {{ editingFilm() ? 'Mentés' : 'Hozzáadás' }}
              </button>
              @if (editingFilm()) {
                <button
                  type="button"
                  (click)="cancelEdit()"
                  class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Mégse
                </button>
              }
            </div>
          </form>
        </div>

        <!-- Films List -->
        <div class="bg-white shadow rounded-lg overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200">
            <h2 class="text-lg font-medium">Filmek</h2>
          </div>
          <ul class="divide-y divide-gray-200">
            @for (film of films(); track film.id) {
              <li class="px-6 py-4 hover:bg-gray-50">
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h3 class="text-sm font-medium text-gray-900">{{ film.title }}</h3>
                    <p class="text-sm text-gray-500">{{ film.director }} • {{ film.duration }} perc • {{ film.age_rating ? film.age_rating + '+' : 'Korhatár nélkül' }} • {{ film.genre || 'Nincs műfaj' }}</p>
                  </div>
                  <div class="flex space-x-2">
                    <button
                      (click)="editFilm(film)"
                      class="px-3 py-1 text-sm font-medium text-indigo-600 hover:text-indigo-900"
                    >
                      Szerkesztés
                    </button>
                    <button
                      (click)="deleteFilm(film.id!)"
                      class="px-3 py-1 text-sm font-medium text-red-600 hover:text-red-900"
                    >
                      Törlés
                    </button>
                  </div>
                </div>
              </li>
            } @empty {
              <li class="px-6 py-4 text-center text-gray-500">
                Nincs még film az adatbázisban
              </li>
            }
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  films = signal<Film[]>([]);
  editingFilm = signal<Film | null>(null);
  filmForm: Film = this.getEmptyForm();

  constructor(
    public authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('AdminDashboard ngOnInit called');
    console.log('API URL:', environment.apiUrl);
    console.log('Initial films signal:', this.films());
    this.loadFilms();
  }

  loadFilms(): void {
    console.log('Loading films from API...');
    this.http.get<{success: boolean, data: Film[]}>(`${environment.apiUrl}/films`)
      .subscribe({
        next: (response) => {
          console.log('Raw API response:', response);
          const films = response.data || (Array.isArray(response) ? response : []);
          console.log('Extracted films:', films);
          console.log('Number of films:', films.length);
          this.films.set(films as Film[]);
          console.log('Films signal value after set:', this.films());
        },
        error: (err) => {
          console.error('Error loading films:', err);
          this.films.set([]);
        }
      });
  }

  saveFilm(): void {
    console.log('Saving film, token:', this.authService.getToken());
    console.log('Is authenticated:', this.authService.isAuthenticated());
    
    if (this.editingFilm()) {
      // Update existing film
      this.http.put(`${environment.apiUrl}/films/${this.editingFilm()!.id}`, this.filmForm)
        .subscribe({
          next: () => {
            alert('Film sikeresen frissítve!');
            this.loadFilms();
            this.cancelEdit();
          },
          error: (err) => {
            console.error('Error updating film:', err);
            alert('Hiba a mentés során: ' + (err.error?.message || err.message));
          }
        });
    } else {
      // Create new film
      this.http.post(`${environment.apiUrl}/films`, this.filmForm)
        .subscribe({
          next: (response) => {
            console.log('Film created:', response);
            alert('Film sikeresen hozzáadva!');
            this.filmForm = this.getEmptyForm();
            this.loadFilms();
          },
          error: (err) => {
            console.error('Error creating film:', err);
            alert('Hiba a mentés során: ' + (err.error?.message || err.message));
          }
        });
    }
  }

  editFilm(film: Film): void {
    this.editingFilm.set(film);
    this.filmForm = { ...film };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingFilm.set(null);
    this.filmForm = this.getEmptyForm();
  }

  deleteFilm(id: number): void {
    if (!confirm('Biztos törölni szeretné ezt a filmet?')) {
      return;
    }

    this.http.delete(`${environment.apiUrl}/films/${id}`)
      .subscribe({
        next: () => this.loadFilms(),
        error: (err) => alert('Hiba a törlés során: ' + (err.error?.message || err.message))
      });
  }

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/admin/login']);
    });
  }

  private getEmptyForm(): Film {
    return {
      title: '',
      description: '',
      poster_image: '',
      duration: 0,
      age_rating: 0,
      director: '',
      genre: '',
      trailer_url: '',
      is_active: true,
      is_premiere: false
    };
  }
}
