<?php

namespace App\Http\Controllers;
use Illuminate\Http\JsonResponse;
use App\Http\Requests\StoreExamRequest;
use App\Models\Exam;
use Illuminate\Http\Request;
class ExamController extends Controller
{
    /**
     * POST /exams
     */
    public function store(StoreExamRequest $request): JsonResponse
    {
        $data = $request->validated();

        $exam = Exam::create($data);
        return response()->json($exam, 201);
    }
/**
     * GET /exams
     * Lấy danh sách kỳ thi có phân trang
     */
    public function index(Request $request): JsonResponse
    {
        // Lấy số lượng phần tử mỗi trang, mặc định là 10
        $perPage = $request->input('size', 10);

        // Lấy danh sách kỳ thi theo phân trang (có thể thêm sắp xếp nếu muốn)
        $exams = Exam::orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($exams);
    }
   
}
