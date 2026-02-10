<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TicketType extends Model
{
    protected $fillable = [
        'name',
        'description',
        'price_2d',
        'price_3d',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'price_2d' => 'integer',
        'price_3d' => 'integer',
    ];

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}
