<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreQuestionRequest;
use App\Models\Question;

class QuestionController extends Controller
{
    public function store(StoreQuestionRequest $request)
    {
        $validated = $request->validated();
        $question = Question::create([
            'exam_id' => $validated['examId'],
            'parent_id' => $validated['parent'] ?? null,
            'content_type' => $validated['contentType'] ?? 'docx',
            'order_index' => $validated['orderIndex'] ?? 0,
            'content' => $validated['content'],
            'type' => $validated['type'],
            'description' => $validated['description'] ?? null,
        ]);

        // Nếu có answers
        if (!empty($validated['answers'])) {
            foreach ($validated['answers'] as $answerData) {
                $question->answers()->create($answerData);
            }
        }

        return response()->json($question->load('answers'), 201);
    }
     public function getByExam(int $id)
    {
        // Lấy tất cả câu hỏi theo exam_id (bao gồm answers + children)
        $questions = Question::where('exam_id', $id)
            ->with(['answers', 'children.answers'])
            ->whereNull('parent_id') // chỉ lấy câu hỏi gốc
            ->orderBy('order_index')
            ->get();

        if ($questions->isEmpty()) {
            return response()->json([
                'message' => 'Không tìm thấy câu hỏi nào cho đề thi này.',
                'questions' => [],
            ], 404);
        }

        return response()->json([
            'message' => 'Lấy danh sách câu hỏi thành công.',
            'questions' => $questions,
        ], 200);
    }
}

