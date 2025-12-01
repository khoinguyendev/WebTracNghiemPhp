<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ExamCandidate extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'identifier',
        'birth_date',
        'room_id',
        'exam_id',
        'score',
        'graded',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'graded' => 'boolean',
        'score' => 'float',
    ];

    public function room()
    {
        return $this->belongsTo(Room::class);
    }

    public function exam()
    {
        return $this->belongsTo(Exam::class);
    }
}
