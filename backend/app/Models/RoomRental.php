<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RoomRental extends Model
{
    protected $fillable = [
        'customer_name',
        'customer_email',
        'customer_phone',
        'event_description',
        'preferred_date',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'preferred_date' => 'date',
    ];
}
