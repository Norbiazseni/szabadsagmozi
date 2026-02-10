import { Movie } from "./movie.model";

export interface Screening {
  id: number;
  movieId: number;
  movie?: Movie;
  date: Date;
  startTime: string; // "17:00"
  endTime?: string; // "19:00"
  room?: string;
  availableSeats: number;
  totalSeats: number;
  price: number;
  isDubbed?: boolean; // Magyar szinkron
}

export interface ScreeningByDate {
  date: string;
  screenings: Screening[];
}