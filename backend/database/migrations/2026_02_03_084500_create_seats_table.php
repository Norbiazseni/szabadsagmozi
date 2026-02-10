<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('seats', function (Blueprint $table) {
            $table->id();
            $table->string('room'); // Terem neve (pl. "Szabadság terem")
            $table->integer('row_number'); // Sor száma (1-13)
            $table->integer('seat_number'); // Szék száma sorban (1-12)
            $table->enum('seat_type', ['standard', 'wheelchair', 'companion'])->default('standard'); // standard, wheelchair (kék), companion (zöld mellette)
            $table->boolean('is_available')->default(true); // Létezik-e a szék (pl. 1-3 sor nincs)
            $table->timestamps();
            
            // Egyedi index: ugyanaz a szék nem lehet kétszer ugyanabban a teremben
            $table->unique(['room', 'row_number', 'seat_number']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seats');
    }
};
