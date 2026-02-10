<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Screening extends Model
{
    protected $fillable = [
        'film_id',
        'screening_time',
        'room',
        'format',
        'is_dubbed',
        'available_seats',
        'total_seats',
        'is_active',
    ];

    protected $casts = [
        'screening_time' => 'datetime',
        'is_dubbed' => 'boolean',
        'is_active' => 'boolean',
        'available_seats' => 'integer',
        'total_seats' => 'integer',
    ];

    public function film(): BelongsTo
    {
        return $this->belongsTo(Film::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
