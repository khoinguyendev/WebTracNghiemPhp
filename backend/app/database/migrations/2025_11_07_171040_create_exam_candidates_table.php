<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exam_candidates', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Tên người thi
            $table->string('identifier')->unique(); // Mã định danh (CMND, MSSV,...)
            $table->date('birth_date')->nullable(); // Ngày sinh
            $table->uuid('room_id'); // Phòng thi (UUID)
            $table->unsignedBigInteger('exam_id'); // Liên kết đến đề thi (exam)
            $table->float('score')->nullable(); // Điểm thi
            $table->boolean('graded')->default(false); // Đã chấm hay chưa
            $table->timestamps();

            // Khóa ngoại
            $table->foreign('room_id')
                  ->references('id')
                  ->on('rooms')
                  ->onDelete('cascade');

            $table->foreign('exam_id')
                  ->references('id')
                  ->on('exams')
                  ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exam_candidates');
    }
};
