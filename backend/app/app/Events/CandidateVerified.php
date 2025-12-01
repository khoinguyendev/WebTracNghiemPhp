<?php

namespace App\Events;

use App\Models\ExamCandidate;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CandidateVerified implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $candidate;
    public $roomId;

    public function __construct(ExamCandidate $candidate)
    {
        $this->candidate = $candidate;
        $this->roomId = $candidate->room_id;
    }

    public function broadcastOn(): Channel
    {
        // Mỗi phòng thi là một channel riêng
        return new Channel('room.' . $this->roomId);
    }

    public function broadcastAs(): string
    {
        return 'candidate.verified';
    }

    public function broadcastWith(): array
    {
        return [
            'id' => $this->candidate->id,
            'name' => $this->candidate->name,
            'identifier' => $this->candidate->identifier,
            'birth_date' => $this->candidate->birth_date->format('Y-m-d'),
        ];
    }
}
