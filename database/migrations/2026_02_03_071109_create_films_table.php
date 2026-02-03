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
        Schema::create('films', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('director')->nullable();
            $table->string('genre')->nullable();
            $table->integer('duration')->comment('Duration in minutes');
            $table->integer('age_rating')->nullable()->comment('Age rating');
            $table->string('poster_image')->nullable();
            $table->string('trailer_url')->nullable();
            $table->boolean('is_premiere')->default(false);
            $table->boolean('is_active')->default(true);
            $table->date('release_date')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('films');
    }
};
