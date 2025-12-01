<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreExamRequest extends FormRequest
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
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|min:1|max:255',
            'description' => 'nullable|string|min:1',
        ];
    }
    public function messages(): array
    {
        return [
            'title.required' => 'Trường title là bắt buộc.',
            'title.string' => 'Trường title phải là chuỗi ký tự.',
            'title.max' => 'Trường title không được vượt quá 255 ký tự.',
        ];
    }
}
