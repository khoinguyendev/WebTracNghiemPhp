import { useState } from "react";
import Button from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { updateRoom } from "@/api/room";
import { toast } from "sonner";
import type { Room } from "@/types/room";

const YesNo = ({ room }: { room: Room }) => {
  const [isLoading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const handleYes = async () => {
    setLoading(true);
    try {
      await updateRoom({ id: room.id, status: "running" });
      toast.success("Phòng thi đã được bắt đầu.");
    } catch (err: any) {
      console.error("Error updating room:", err);
      toast.error(
        err.response?.data?.message || "Đã có lỗi xảy ra khi cập nhật phòng."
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
        <Button className="cursor-pointer" onClick={() => setOpen(true)}>
          Bắt đầu thi
        </Button>
      ) : (
        <Button disabled>Đang thi</Button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader title="Bạn có chắc muốn bắt đầu thi?" />
          <DialogTitle className="hidden">
            Bạn có chắc muốn bắt đầu thi?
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

export default YesNo;
