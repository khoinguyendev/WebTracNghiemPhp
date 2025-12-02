import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import { checkUser } from "@/api/room-user";
import { socket } from "@/admin/tables/socket";
import ExamQuestion from "@/components/client/ExamQuestion";

const ExamRoom = () => {
  const navigate = useNavigate();
  const roomId = localStorage.getItem("roomId");
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [identifier, setIdentifier] = useState("");
  const [candidate, setCandidate] = useState<{
    id: number;
    name: string;
    identifier: string;
    birth_date: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Điều hướng nếu không có roomId
  useEffect(() => {
    if (!roomId) {
      navigate("/client");
    }
  }, [roomId, navigate]);
  useEffect(() => {
    return () => {
      if (roomId) {
        socket.emit("leaveRoom", {
          room: `room.${roomId}`,
          identifier: localStorage.getItem("candidateIdentifier") || null,
        });
        console.log(`Client đã rời phòng ${roomId}`);
      }
    };
  }, [roomId]);
  useEffect(() => {
    const handleFullscreenChange = () => {
      // Nếu KHÔNG còn fullscreen → user đã thoát fullscreen
      if (!document.fullscreenElement) {
        console.log("User thoát fullscreen!");
        setShowExitConfirm(true); // mở modal cảnh báo
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);
  // Gọi API kiểm tra mã định danh
  const handleConfirm = async () => {
    if (!identifier.trim()) return setError("Vui lòng nhập mã định danh!");
    setLoading(true);
    setError("");

    try {
      const res = await checkUser(roomId!, identifier);

      // Lưu candidate thành công
      setCandidate({
        id: res.data.id,
        name: res.data.name,
        birth_date: res.data.birth_date,
        identifier: res.data.identifier,
      });
      localStorage.setItem("candidateIdentifier", identifier);
      // Tham gia room Socket.IO
      socket.emit("joinRoom", `room.${roomId}`);

      // Nếu muốn thông báo backend server biết thí sinh đã vào phòng
      socket.emit("candidateVerified", {
        ...res.data,
        room: `room.${roomId}`,
        status: "verified",
      });
      const openFullscreen = () => {
        const element = document.documentElement as any;

        if (element.requestFullscreen) {
          element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) {
          element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) {
          element.msRequestFullscreen();
        }
      };
      setIsModalOpen(false);
      // openFullscreen();
    } catch (err: any) {
      setCandidate(null);
      setError(err.message || "Đã xảy ra lỗi, vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      {/* Hiển thị thông tin thí sinh nếu có */}

      {/* Modal nhập mã định danh */}
      {!candidate ? (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent
            className="sm:max-w-md"
            onInteractOutside={(e) => e.preventDefault()}
            onEscapeKeyDown={(e) => e.preventDefault()}
          >
            <DialogHeader title="Nhập mã định danh" />
            <DialogTitle className="hidden">Nhập mã định danh</DialogTitle>
            <DialogDescription className="hidden">
              Vui lòng nhập mã định danh (CMND/MSSV...) để xác thực thí sinh.
            </DialogDescription>

            <input
              className="w-full mt-4 p-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
              placeholder="Nhập mã định danh..."
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            {!candidate && (
              <div className="mt-4 flex justify-end gap-2">
                <Button onClick={handleConfirm} disabled={loading}>
                  {loading ? "Đang kiểm tra..." : "Xác nhận"}
                </Button>
              </div>
            )}
            {candidate && (
              <p className="text-center mt-4 text-red-500">Chờ phát đề...</p>
            )}
          </DialogContent>
        </Dialog>
      ) : (
        <ExamQuestion candidate={candidate} />
      )}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full animate-scaleIn">
            <h2 className="text-xl font-semibold text-red-600 text-center">
              Bạn đã thoát chế độ toàn màn hình!
            </h2>

            <p className="text-gray-700 text-center mt-3">
              Nếu bạn thoát,{" "}
              <b className="text-red-500">
                kết quả bài thi sẽ không được công nhận.
              </b>
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                onClick={() => navigate("/client")}
              >
                Thoát và hủy bài thi
              </button>

              <button
                className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
                onClick={() => {
                  setShowExitConfirm(false);
                  document.documentElement.requestFullscreen();
                }}
              >
                Tiếp tục làm bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamRoom;
