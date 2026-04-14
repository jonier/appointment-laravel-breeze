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
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained('businesses')->onDelete('cascade');

            $table->date('date');
            $table->time('time');

            $table->string('customer', 120);
            $table->string('service', 120);
            $table->string('notes', 500)->nullable();

            $table->timestamps();
            $table->unique(['business_id', 'date', 'time']);
            $table->index('business_id');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('appointments');
    }
};
