import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { checkRoom } from "@/api/room";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const RoomModal = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleConfirm = async () => {
    setLoading(true);
    try {
      const response = await checkRoom(roomId);
      localStorage.setItem("roomId", response.room.id);
      setIsOpenModal(false);
      navigate("/exam-room"); 
    } catch (error) {
      console.error("Error checking room:", error);
      toast.error("Không tìm thấy phòng với ID đã nhập.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpenModal} onOpenChange={setIsOpenModal}>
      <DialogTrigger asChild>
        <Button>Phòng thi</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader title="Nhập ID phòng thi" />
        <DialogTitle className="hidden">Nhập ID phòng thi</DialogTitle>
        <DialogDescription className="hidden">
          Vui lòng nhập ID của phòng thi bạn muốn tham gia.
        </DialogDescription>

        <input
          className="w-full mt-4 p-2 border rounded-md outline-none focus:ring-2 focus:ring-primary"
          placeholder="Nhập ID phòng..."
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setIsOpenModal(false)}>
            Đóng
          </Button>
          <Button disabled={loading} onClick={handleConfirm}>{loading ? "Đang xác nhận..." : "Xác nhận"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RoomModal;
