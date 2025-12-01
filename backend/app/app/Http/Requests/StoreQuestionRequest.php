<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreQuestionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'examId' => ['required', 'integer', 'exists:exams,id'],
            'parent' => ['nullable', 'integer', 'exists:questions,id'],
            'contentType' => ['nullable', Rule::in(['docx', 'image', 'mp3'])],
            'orderIndex' => ['nullable', 'integer'],
            'content' => ['required', 'string'],
            'type' => ['required', 'string'],
            'description' => ['nullable', 'string'],

            // Mảng câu trả lời (answers)
            'answers' => ['nullable', 'array'],
            'answers.*.content' => ['nullable', 'string'],
            'answers.*.isCorrect' => ['boolean'],
            'answers.*.matchKey' => ['nullable', 'string', 'max:50'],
            'answers.*.position' => ['nullable', Rule::in(['left', 'right'])],
            'answers.*.orderIndex' => ['nullable', 'integer'],

            // Mảng con (children)
            'children' => ['nullable', 'array'],
        ];
    }

    /**
     * Custom error messages.
     */
    public function messages(): array
    {
        return [
            'examId.required' => 'Trường examId là bắt buộc.',
            'examId.exists' => 'Exam không tồn tại.',
            'content.required' => 'Trường content là bắt buộc.',
            'type.required' => 'Trường type là bắt buộc.',
        ];
    }
}
