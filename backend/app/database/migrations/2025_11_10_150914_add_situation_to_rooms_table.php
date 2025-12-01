<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            // ✅ Thêm cột status, giá trị mặc định là 'pending' (chưa thi)
            $table->enum('status', ['pending', 'running', 'finished'])
                  ->default('pending')
                  ->after('time')
                  ->comment('Trạng thái phòng thi: pending=chưa thi, running=đang thi, finished=đã kết thúc');
        });
    }

    public function down(): void
    {
        Schema::table('rooms', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
};
