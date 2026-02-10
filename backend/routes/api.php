<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FilmController;
use App\Http\Controllers\Api\ScreeningController;
use App\Http\Controllers\Api\TicketTypeController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\RoomRentalController;
use App\Http\Controllers\Api\SeatController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Api\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Authentication (Admin only)
Route::post('admin/login', [AuthController::class, 'login']);

// Public routes
// Films - Public read, Admin write
Route::get('films', [FilmController::class, 'index']);
Route::get('films/{id}', [FilmController::class, 'show']);

// Films - Public read, Admin write
Route::get('films', [FilmController::class, 'index']);
Route::get('films/{id}', [FilmController::class, 'show']);

// Screenings - Public read
Route::get('screenings', [ScreeningController::class, 'index']);
Route::get('screenings/date/{date}', [ScreeningController::class, 'getByDate']);
Route::get('screenings/{id}', [ScreeningController::class, 'show']);

// Ticket Types
Route::apiResource('ticket-types', TicketTypeController::class);

// Tickets
Route::post('tickets/reserve', [TicketController::class, 'reserve']);
Route::get('tickets/prices', [TicketController::class, 'prices']);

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

// Protected Admin routes
Route::middleware('admin')->group(function () {
    // Auth endpoints
    Route::post('admin/logout', [AuthController::class, 'logout']);
    Route::get('admin/me', [AuthController::class, 'me']);
    
    // Films management
    Route::post('films', [FilmController::class, 'store']);
    Route::put('films/{id}', [FilmController::class, 'update']);
    Route::delete('films/{id}', [FilmController::class, 'destroy']);
    
    // Screenings management
    Route::post('screenings', [ScreeningController::class, 'store']);
    Route::put('screenings/{id}', [ScreeningController::class, 'update']);
    Route::delete('screenings/{id}', [ScreeningController::class, 'destroy']);
    
    // Bookings management
    Route::get('admin/bookings', [BookingController::class, 'index']);
    Route::put('bookings/{id}', [BookingController::class, 'update']);
});
