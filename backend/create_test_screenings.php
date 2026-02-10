<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\Film;
use App\Models\Screening;

$film = Film::first();

if (!$film) {
    echo "No films found in database\n";
    exit(1);
}

// Create screenings for today
$screenings = [
    [
        'film_id' => $film->id,
        'screening_time' => '2026-02-10 18:00:00',
        'room' => 'Szabadság terem',
        'format' => '2D',
        'is_dubbed' => false,
        'total_seats' => 100,
        'available_seats' => 100,
        'is_active' => true,
    ],
    [
        'film_id' => $film->id,
        'screening_time' => '2026-02-10 20:30:00',
        'room' => 'Szabadság terem',
        'format' => '2D',
        'is_dubbed' => false,
        'total_seats' => 100,
        'available_seats' => 100,
        'is_active' => true,
    ],
];

foreach ($screenings as $screening) {
    Screening::create($screening);
    echo "Created screening at {$screening['screening_time']}\n";
}

echo "Successfully created " . count($screenings) . " screenings for film: {$film->title}\n";
