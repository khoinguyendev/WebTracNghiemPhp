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
        Schema::create('answers', function (Blueprint $table) {
             $table->id();
            $table->foreignId('question_id')->constrained('questions')->onDelete('cascade');
            $table->text('content')->nullable();
            $table->boolean('is_correct')->default(false);
            $table->string('match_key', 50)->nullable();
            $table->enum('position', ['right', 'left'])->nullable();
            $table->integer('order_index')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('answers');
    }
};
