<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Http;

class RoomController extends Controller
{
    /**
     * POST /rooms
     * Tạo mới phòng
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'time' => 'required|integer|min:1',
            'status' => 'in:pending,running,finished', 
        ]);

        $room = Room::create([
            'name' => $validated['name'],
            'time' => $validated['time'],
             'status' => $validated['status'] ?? 'pending',     
            'created_by' => Auth::id(),
        ]);

        return response()->json($room, 201);
    }

    /**
     * GET /rooms
     * Lấy danh sách phòng
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->input('size', 10);
        $rooms = Room::with('creator')->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($rooms);
    }
/**
     * GET /rooms/{id}/check
     * Kiểm tra phòng có tồn tại và đang ở trạng thái 'pending' hay không
     */
    public function checkRoom(string $id): JsonResponse
    {
        $room = Room::where('id', $id)
                    ->where('status', 'pending')
                    ->first();

        if (!$room) {
            return response()->json([
                'exists' => false,
                'message' => 'Phòng không tồn tại hoặc không ở trạng thái pending.'
            ], 404);
        }

        return response()->json([
            'exists' => true,
            'room' => $room
        ], 200);
    }
    public function updateStatus(Request $request, string $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,running,finished'
        ]);

        $room = Room::find($id);

        if (!$room) {
            return response()->json([
                'message' => 'Không tìm thấy phòng.'
            ], 404);
        }

        // $room->status = $validated['status'];
        $room->save();
        Http::post("http://127.0.0.1:3001/start-exam", [
                'event' => 'candidate.start_exam',
                'data' => [
                    'roomId' => $room->id,
                    'time' => $room->time,
                ],
                'room' => 'room.' . $room->id, // nếu muốn phát theo room
            ]);
        return response()->json([
            'message' => 'Cập nhật trạng thái thành công.',
            'room' => $room
        ], 200);
    }
    public function updateStatusF(Request $request, string $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,running,finished'
        ]);

        $room = Room::find($id);

        if (!$room) {
            return response()->json([
                'message' => 'Không tìm thấy phòng.'
            ], 404);
        }

        // $room->status = $validated['status'];
        $room->save();
        Http::post("http://127.0.0.1:3001/finnal-exam", [
                'event' => 'candidate.finnal-exam',
                'data' => [
                    'roomId' => $room->id,
                    'time' => $room->time,
                ],
                'room' => 'room.' . $room->id, // nếu muốn phát theo room
            ]);
        return response()->json([
            'message' => 'Cập nhật trạng thái thành công.',
            'room' => $room
        ], 200);
    }
}
