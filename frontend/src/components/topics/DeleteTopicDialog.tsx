import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import { deleteExam } from "@/api/exam";



type DeleteDialogProps<T extends { id: number }> = {
  item: T
  onDeleted: (id: number) => void
  url: string
}
export default function DeleteTopicDialog<T extends { id: number }>({
  item,
  onDeleted,
}: DeleteDialogProps<T>) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    try {
      setLoading(true);
      await deleteExam(item.id)
      onDeleted(item.id);
      toast.success("🗑️ Xóa Topic thành công!");
      setOpen(false);
    } catch (error) {
      console.error("Error deleting topic:", error);
      toast.error("❌ Có lỗi xảy ra khi xóa Topic!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" title="Delete">
          <Trash2 className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader
          title="Xác nhận xóa"
          description={`Bạn có chắc chắn muốn xóa topic "${item.id}" không?`}
        />
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Hủy
          </Button>
          <Button variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Đang xóa..." : "Xóa"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}