<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FilmController;
use App\Http\Controllers\Api\ScreeningController;
use App\Http\Controllers\Api\TicketTypeController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\RoomRentalController;
use App\Http\Controllers\Api\SeatController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Films
Route::apiResource('films', FilmController::class);

// Screenings
Route::apiResource('screenings', ScreeningController::class);

// Ticket Types
Route::apiResource('ticket-types', TicketTypeController::class);

// Bookings
Route::apiResource('bookings', BookingController::class);
Route::get('bookings/reference/{reference}', [BookingController::class, 'getByReference']);

// Room Rentals
Route::apiResource('room-rentals', RoomRentalController::class);

// Seats
Route::get('seats/screening/{screeningId}', [SeatController::class, 'getSeatsForScreening']);
Route::get('seats/available/{screeningId}', [SeatController::class, 'getAvailableSeats']);
Route::post('seats/book', [SeatController::class, 'bookSeats']);

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now(),
    ]);
});
