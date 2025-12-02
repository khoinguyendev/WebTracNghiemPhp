import { useState } from "react";
import Button from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { updateRoomF } from "@/api/room";
import { toast } from "sonner";
import type { Room } from "@/types/room";

const Submit = ({ room }: { room: Room }) => {
  const [isLoading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const handleYes = async () => {
    setLoading(true);
    try {
      await updateRoomF({ id: room.id, status: "finished" });
      toast.success("Phòng thi đã kết thúc.");
    } catch (err: any) {
      console.error("Error updating room:", err);
      toast.error(
        err.response?.data?.message || "Đã có lỗi xảy ra."
      );
    } finally {
      setLoading(false);
    }
    console.log("Bạn chọn Có");
    setOpen(false);
  };

  const handleNo = () => {
    setOpen(false);
  };

  return (
    <>
      {room.status !== "running" ? (
        <Button className="cursor-pointer" variant="warning" onClick={() => setOpen(true)}>
         Thu bài
        </Button>
      ) : (
        <Button disabled>Đang thi</Button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader title="Bạn có chắc muốn bắt đầu thi?" />
          <DialogTitle className="hidden">
            Bạn có muốn thu bài không?
          </DialogTitle>

          <div className="flex justify-end gap-3 mt-4">
            <Button disabled={isLoading} variant="ghost" onClick={handleNo}>
              Không
            </Button>

            <Button disabled={isLoading} onClick={handleYes} variant="warning">
              Có
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Submit;
