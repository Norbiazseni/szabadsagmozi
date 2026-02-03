<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Seat extends Model
{
    protected $fillable = [
        'room',
        'row_number',
        'seat_number',
        'seat_type',
        'is_available',
    ];

    protected $casts = [
        'row_number' => 'integer',
        'seat_number' => 'integer',
        'is_available' => 'boolean',
    ];

    public function seatBookings(): HasMany
    {
        return $this->hasMany(SeatBooking::class);
    }

    /**
     * Check if seat is booked for a specific screening
     */
    public function isBookedForScreening($screeningId): bool
    {
        return $this->seatBookings()
            ->where('screening_id', $screeningId)
            ->exists();
    }
}
