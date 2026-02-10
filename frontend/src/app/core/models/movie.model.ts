export interface Movie {
  id: number;
  title: string;
  description: string;
  posterUrl: string;
  ageRating: number; // 2, 3, 4, 5
  duration: number; // percben
  genre: string;
  director: string;
  cast: string[];
  isCurrentlyShowing: boolean;
  isPremiere: boolean;
  premiereDate?: Date;
  releaseDate?: Date;
  trailerUrl?: string;
  trailer?: string;
}

export interface MovieListResponse {
  data: Movie[];
  total: number;
}