<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ExamController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\ExamCandidateController;
/*
|--------------------------------------------------------------------------
| AUTHENTICATION
|--------------------------------------------------------------------------
| Các route đăng ký, đăng nhập, đăng xuất và lấy thông tin người dùng
*/
Route::prefix('auth')->group(function () {
    Route::post('/signup', [AuthController::class, 'signup']); // Đăng ký
    Route::post('/login', [AuthController::class, 'login']);   // Đăng nhập
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:api'); // Đăng xuất
    Route::get('/me', [AuthController::class, 'me'])->middleware('auth:api');          // Lấy thông tin người dùng hiện tại
});

/*
|--------------------------------------------------------------------------
| EXAMS
|--------------------------------------------------------------------------
| Chỉ admin mới được phép tạo đề thi
*/
Route::middleware(['auth:api', 'role:admin'])->group(function () {
    Route::post('/exams', [ExamController::class, 'store']); // Chỉ admin được phép tạo đề thi
    Route::put('/rooms/{id}/status', [RoomController::class, 'updateStatus']);
    Route::put('/rooms/{id}/statusf', [RoomController::class, 'updateStatusF']);

    Route::get('/rooms/{id}/details', [ExamCandidateController::class, 'getRoomDetails']);
});

/*
|--------------------------------------------------------------------------
| QUESTIONS
|--------------------------------------------------------------------------
| Các API lấy và tạo câu hỏi
*/
Route::prefix('questions')->group(function () {
    Route::post('/', [QuestionController::class, 'store'])->middleware('auth:api'); // Tạo câu hỏi (yêu cầu đăng nhập)
});

Route::get('/exams/{id}/questions', [QuestionController::class, 'getByExam'])
    ->whereNumber('id'); // Lấy danh sách câu hỏi theo đề
Route::get('/exams', [ExamController::class, 'index']);


Route::middleware('auth:api')->group(function () {
    Route::post('/rooms', [RoomController::class, 'store']); // Tạo phòng
    Route::get('/rooms', [RoomController::class, 'index']);  // Danh sách phòng
});
Route::get('/rooms/{id}/check', [RoomController::class, 'checkRoom']);

Route::get('/exam-candidates', [ExamCandidateController::class, 'index']);
Route::post('/exam-candidates/bulk', [ExamCandidateController::class, 'storeMany']);
Route::get('/exam-candidates/check', [ExamCandidateController::class, 'check']);
Route::put('/exam-candidates/{id}/score', [ExamCandidateController::class, 'updateScore']);
