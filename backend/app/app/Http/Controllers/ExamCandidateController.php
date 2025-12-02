<?php

namespace App\Http\Controllers;

use App\Models\ExamCandidate;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use App\Models\Room;
class ExamCandidateController extends Controller
{
    /**
     * POST /exam-candidates/bulk
     * Thêm danh sách thí sinh vào kỳ thi (transaction)
     */
    public function storeMany(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'candidates' => 'required|array|min:1',
            'candidates.*.name' => 'required|string|max:255',
            'candidates.*.identifier' => 'required|string|max:50',
            'candidates.*.birth_date' => 'required|date',
            'candidates.*.room_id' => 'required|exists:rooms,id',
            'candidates.*.exam_id' => 'required|exists:exams,id',
            'candidates.*.score' => 'nullable|numeric|min:0|max:10',
            'candidates.*.graded' => 'boolean',
        ]);

        try {
            DB::beginTransaction();

            $created = [];

            foreach ($validated['candidates'] as $data) {
                $candidate = ExamCandidate::create($data);
                $created[] = $candidate;
            }

            DB::commit();

            return response()->json([
                'message' => '✅ Thêm danh sách thí sinh thành công!',
                'data' => $created,
            ], 201);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'message' => '❌ Có lỗi xảy ra khi thêm thí sinh!',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * GET /exam-candidates
     * Lấy danh sách toàn bộ thí sinh
     */
    public function index(): JsonResponse
    {
        $candidates = ExamCandidate::with(['room', 'exam'])->get();

        return response()->json($candidates);
    }

    /**
 * GET /api/exam-candidates/check
 * Kiểm tra mã định danh trong phòng thi (chỉ khi phòng thi đang pending)
 * Ví dụ: /api/exam-candidates/check?identifier=123456&roomId=uuid-room
 */
public function check(Request $request): JsonResponse
{
    $validated = $request->validate([
        'identifier' => 'required|string|max:50',
        'roomId' => 'required|string|exists:rooms,id',
    ]);

    // Lấy phòng thi
    $room = \App\Models\Room::find($validated['roomId']);

    if (!$room) {
        return response()->json([
            'message' => 'Không tìm thấy phòng thi!',
        ], 404);
    }

    // Kiểm tra trạng thái phòng thi
    if ($room->status !== 'pending') {
        return response()->json([
            'message' => 'Phòng thi không ở trạng thái pending, không thể xác thực thí sinh!',
            'room_status' => $room->status,
        ], 403);
    }

    // Tìm thí sinh theo mã định danh và phòng thi
    $candidate = ExamCandidate::where('identifier', $validated['identifier'])
        ->where('room_id', $validated['roomId'])
        ->first();

    if (!$candidate) {
        return response()->json([
            'message' => 'Không tìm thấy thí sinh trong phòng thi này!',
        ], 404);
    }
   Http::post("http://127.0.0.1:3001/broadcast", [
        'event' => 'candidate.verified',
        'data' => [
            'name' => $candidate['name'],
            'identifier' => $candidate['identifier'],
        ],
        'room' => 'room.' . $candidate['room_id'], // nếu muốn phát theo room
    ]);

    return response()->json([
        'message' => 'Xác thực thành công!',
        'data' => $candidate,
    ]);
}
    /**
     * GET /rooms/{roomId}/details
     * Lấy chi tiết phòng cùng với số lượng thí sinh
     */
    public function getRoomDetails(string $roomId)
    {
        $room = Room::with(['candidates'])
            ->where('id', $roomId)
            ->first();

        if (!$room) {
            return response()->json([
                'message' => 'Phòng không tồn tại.'
            ], 404);
        }

        return response()->json([
            'room' => $room,
            'total_candidates' => $room->candidates->count()
        ]);
    }

    public function updateScore(Request $request, int $id)
    {
        $validated = $request->validate([
            'score' => 'required|numeric|min:0|max:10',
        ]);

        $candidate = ExamCandidate::find($id);

        if (!$candidate) {
            return response()->json([
                'message' => 'Không tìm thấy thí sinh.'
            ], 404);
        }

        $candidate->score = $validated['score'];
        $candidate->graded = true;
        $candidate->save();
        Http::post("http://127.0.0.1:3001/score", [
                'event' => 'candidate.score_updated',
                'data' => [
                    'candidateId' => $candidate->id,
                    'score' => $candidate->score,
                ],
                'room' => 'room.' . $candidate->room_id, // nếu muốn phát theo room
            ]);
        return response()->json([
            'message' => 'Cập nhật trạng thái thành công.',
            'candidate' => $candidate
        ], 200);
    }
}
