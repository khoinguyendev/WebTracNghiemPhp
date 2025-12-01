<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;

class Room extends Model
{
    use HasFactory;

    protected $fillable = ['id', 'name', 'time','status', 'created_by'];

    public $incrementing = false; // vì dùng UUID
    protected $keyType = 'string';

    protected static function boot()
    {
        parent::boot();

        // Tự động sinh UUID khi tạo mới
        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = (string) Str::uuid();
            }
        });
    }

    // Quan hệ với user
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
    public function candidates()
    {
        return $this->hasMany(\App\Models\ExamCandidate::class);
    }
}
