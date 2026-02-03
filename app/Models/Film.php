<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Film extends Model
{
    protected $fillable = [
        'title',
        'description',
        'director',
        'genre',
        'duration',
        'age_rating',
        'poster_image',
        'trailer_url',
        'is_premiere',
        'is_active',
        'release_date',
    ];

    protected $casts = [
        'is_premiere' => 'boolean',
        'is_active' => 'boolean',
        'release_date' => 'date',
        'duration' => 'integer',
        'age_rating' => 'integer',
    ];

    public function screenings(): HasMany
    {
        return $this->hasMany(Screening::class);
    }
}
