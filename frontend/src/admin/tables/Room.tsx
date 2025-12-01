import { useEffect, useMemo, useState } from "react";
import Button from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTrigger,
} from "../../components/ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { addRoom, getRooms } from "@/api/room";
import type { Room } from "@/types/room";
import { formatDate } from "@/utils/formatDate";
import { Link } from "react-router-dom";

export default function RoomsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [page, setPage] = useState(1);
  const [size] = useState(10);
  const columns = useMemo(
    () => ["id", "name", "time", "createdAt", "updatedAt", "actions"] as const,
    []
  );
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  // fetch API
  useEffect(() => {
    async function fetchTopics() {
      try {
        const res = await getRooms({ page, size });
        setRooms(res.data);
        setTotal(res.last_page);
      } catch (err) {
        console.error("Error fetching topics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTopics();
  }, [page]);
  // ✅ Thêm phòng thi
  async function handleAddRoom(newRoom: { name: string; time: number }) {
    try {
      const room = await addRoom(newRoom);
      setRooms((prev) => [room, ...prev]);
      setIsAddOpen(false);
      toast.success("✅ Thêm phòng thi thành công!");

      setIsAddOpen(false);
    } catch (error) {
      console.error("Error adding room:", error);
      toast.error("❌ Có lỗi xảy ra khi tạo phòng thi!");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Phòng thi</h2>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>Tạo phòng thi</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle className="hidden">Tạo phòng thi</DialogTitle>
            <DialogDescription>
              Nhập tên phòng và thời gian làm bài (phút)
            </DialogDescription>
            <AddRoomForm
              onSubmit={handleAddRoom}
              onCancel={() => setIsAddOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="card overflow-auto">
        <table className="w-full text-sm">
          <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
            <tr>
              {columns.map((c) => (
                <th key={c} className="text-left px-4 py-3 capitalize">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-4 py-6 text-center" colSpan={columns.length}>
                  Loading...
                </td>
              </tr>
            ) : rooms.length > 0 ? (
              rooms.map((t) => (
                <tr
                  key={t.id}
                  className="border-t"
                  style={{ borderColor: "rgb(var(--color-border))" }}
                >
                  <td className="px-4 py-3">{t.id}</td>
                  <td className="px-4 py-3">{t.name}</td>
                  <td className="px-4 py-3">{t.time}</td>
                  <td className="px-4 py-3">{formatDate(t.created_at)}</td>
                  <td className="px-4 py-3">{formatDate(t.updated_at)}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <Link to={`${t.id}/rooms-users`} className="text-blue-500 hover:underline">
                      Thêm danh sách người thi
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="px-4 py-6 text-center muted"
                  colSpan={columns.length}
                >
                  No rooms yet. Click Add Room to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------------------------------------- */
/* 🧩 Form thêm phòng thi                              */
/* -------------------------------------------------- */

function AddRoomForm({
  onSubmit,
  onCancel,
  initialValues,
}: {
  onSubmit: (r: { name: string; time: number }) => void;
  onCancel: () => void;
  initialValues?: { name: string; time: number };
}) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [time, setTime] = useState(initialValues?.time ?? 60); // mặc định 60 phút

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || time <= 0) {
      toast.error("⚠️ Vui lòng nhập tên phòng và thời gian hợp lệ!");
      return;
    }
    onSubmit({ name: name.trim(), time });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Tên phòng</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full h-10 rounded-md px-3 text-sm"
          placeholder="Nhập tên phòng"
          style={{
            backgroundColor: "rgb(var(--color-muted))",
            border: "1px solid rgb(var(--color-border))",
          }}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Thời gian (phút)</label>
        <input
          type="number"
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          className="mt-1 w-full h-10 rounded-md px-3 text-sm"
          min={1}
          placeholder="Nhập thời gian làm bài (phút)"
          style={{
            backgroundColor: "rgb(var(--color-muted))",
            border: "1px solid rgb(var(--color-border))",
          }}
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="destructive" onClick={onCancel}>
          Hủy
        </Button>
        <Button type="submit" variant="default">
          Lưu
        </Button>
      </div>
    </form>
  );
}
