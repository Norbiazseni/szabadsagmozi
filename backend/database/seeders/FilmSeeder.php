<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Film;
use App\Models\Screening;

class FilmSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $films = [
            [
                'title' => 'Beléd estem',
                'description' => 'Egy romantikus vígjáték.',
                'director' => 'N/A',
                'genre' => 'Romantikus vígjáték',
                'duration' => 105,
                'age_rating' => 12,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-02-01',
            ],
            [
                'title' => 'Mágikus Állatok Iskolája - Együtt a sültért',
                'description' => 'Gyerekeknek szóló kalandfilm.',
                'director' => 'N/A',
                'genre' => 'Kaland, Családi',
                'duration' => 95,
                'age_rating' => 6,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-02-01',
            ],
            [
                'title' => 'Üvöltő szelek',
                'description' => 'Dráma.',
                'director' => 'N/A',
                'genre' => 'Dráma',
                'duration' => 120,
                'age_rating' => 12,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-02-01',
            ],
            [
                'title' => 'Iram',
                'description' => 'Premier - Akció thriller',
                'director' => 'N/A',
                'genre' => 'Akció',
                'duration' => 110,
                'age_rating' => 12,
                'is_premiere' => true,
                'is_active' => true,
                'release_date' => '2026-02-05',
            ],
            [
                'title' => 'Elli és a szívnycsapat',
                'description' => 'Animációs családi film.',
                'director' => 'N/A',
                'genre' => 'Animáció',
                'duration' => 85,
                'age_rating' => 0,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-02-01',
            ],
            [
                'title' => 'Mesterséges kegyelem',
                'description' => 'A jövőben is lesznek gyilkosok. És lesznek zsaruk.',
                'director' => 'N/A',
                'genre' => 'Sci-fi, Thriller',
                'duration' => 102,
                'age_rating' => 16,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-01-28',
            ],
            [
                'title' => 'Nürnberg',
                'description' => 'A második világháború végén élve sikerül elfogni az egyik legfőbb náci vezetőt.',
                'director' => 'Hermann Göringet',
                'genre' => 'Történelmi dráma',
                'duration' => 135,
                'age_rating' => 12,
                'is_premiere' => false,
                'is_active' => true,
                'release_date' => '2026-01-30',
            ],
        ];

        foreach ($films as $filmData) {
            $film = Film::create($filmData);

            // Create some screenings for each film
            $dates = ['2026-02-06', '2026-02-07', '2026-02-08'];
            $times = ['17:00', '19:30'];
            
            foreach ($dates as $date) {
                foreach ($times as $time) {
                    Screening::create([
                        'film_id' => $film->id,
                        'screening_time' => $date . ' ' . $time,
                        'room' => 'Terem ' . rand(1, 3),
                        'format' => rand(0, 1) ? '2D' : '3D',
                        'is_dubbed' => rand(0, 1),
                        'total_seats' => 100,
                        'available_seats' => 100,
                        'is_active' => true,
                    ]);
                }
            }
        }
    }
}
