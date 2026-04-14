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
        Schema::create('businesses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->string('ownerName', 120);
            $table->string('businessName', 120);
            $table->string('businessEmail', 120);
            $table->string('businessPhone', 30);

            $table->string('formattedAddress', 200);
            $table->string('street', 120);
            $table->string('city', 80);
            $table->string('province', 80);
            $table->string('country', 80);
            $table->string('postal_code', 20);

            $table->decimal('lat', 10, 7);
            $table->decimal('lng', 10, 7);

            $table->json('availability')->nullable();

            $table->timestamps();
            
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('businesses');
    }
};
