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
        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exam_id')->constrained('exams')->onDelete('cascade');
            $table->foreignId('parent_id')->nullable()->constrained('questions')->onDelete('cascade');
            $table->text('content');
            $table->enum('content_type', ['docx', 'image', 'mp3'])->default('docx');
            $table->text('description');
            $table->string('type', 50); // multiple_choice, matching, etc.
            $table->integer('order_index')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
