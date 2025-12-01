import { addRoomUsers, getRoomUsersById } from "@/api/room-user";
import type { User } from "@/types/user";
import { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import Button from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { toast } from "sonner";
import type { Topic } from "@/types/topic";
import { getExams } from "@/api/exam";
import { useParams } from "react-router-dom";
import Test from "./Test";

export interface ImportedUser {
  identifier: string;
  name: string;
  birth_date: string;
  exam?: string;
  exam_id?: number;
  score?: number | null;
  graded?: boolean;
  room_id?: string;
}

const RoomUsers = () => {
  const [roomUsers, setRoomUsers] = useState<User[]>([]);
  const [roomDetails, setRoomDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [topics, setTopics] = useState<Topic[]>([]);
  const { id } = useParams();

  const [isImportOpen, setIsImportOpen] = useState(false);
  const [importedUsers, setImportedUsers] = useState<ImportedUser[]>([]);
  const [isChoseExam, setIsChoseExam] = useState(false);

  // fetch API
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await getRoomUsersById(id!);
        console.log("Room details:", res.room);
        setRoomUsers(res.room.candidates);
        setRoomDetails(res.room);
      } catch (err) {
        console.error("Error fetching:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [id]);

  // ✅ Xử lý import Excel
  function handleImportExcel(e: React.ChangeEvent<HTMLInputElement>) {
    console.log("Importing Excel...");
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target?.result;
      if (!data) return;

      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Chuyển sheet thành JSON
      const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, {
        raw: false,
      });
      console.log("Imported Data:", jsonData);
      if (!jsonData || jsonData.length === 0) {
        toast.error("❌ File Excel không có dữ liệu!");
        return;
      }

      setImportedUsers(jsonData);
      setIsImportOpen(true);
      toast.success(`✅ Đã đọc ${jsonData.length} thí sinh từ Excel!`);
    };
    reader.readAsBinaryString(file);
    e.target.value = "";
  }

  const hanldeChoseExam = () => {
    async function fetchTopics() {
      try {
        const res = await getExams({ page: 1, size: 10 });
        setTopics(res.data);
        // setTotal(res.last_page);
      } catch (err) {
        console.error("Error fetching topics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTopics();
    setIsChoseExam(true);
  };
  const handleClickExam = (examId: number) => {
    const updatedUsers = importedUsers.map((user) => ({
      ...user,
      exam_id: examId,
      score: null,
      graded: false,
      room_id: id,
    }));
    setImportedUsers(updatedUsers);
    setIsChoseExam(false);
  };
  const handleSubmit = async () => {
    try {
      await addRoomUsers(importedUsers);

      toast.success("✅ Thêm thành công!");
    } catch (error) {
      console.error("Error adding topic:", error);
      toast.error("❌ Có lỗi xảy ra khi thêm Topic!");
    } finally {
      setIsImportOpen(false);
    }
  };
  return (
    <div className="space-y-4">
      {/* Header */}
      <h2 className="text-xl font-semibold">ID phòng: {id}</h2>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Danh sách thí sinh</h2>

        <label
          htmlFor="importExcel"
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 cursor-pointer inline-block"
        >
          📥 Import Excel
        </label>
        <input
          id="importExcel"
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={handleImportExcel}
        />
      </div>

      {/* Bảng danh sách */}
      {/* <div className="card overflow-auto">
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
                <td className="px-4 py-6 text-center" colSpan={5}>
                  Loading...
                </td>
              </tr>
            ) : roomUsers.length > 0 ? (
              roomUsers.map((t) => (
                <tr
                  key={t.id}
                  className="border-t"
                  style={{ borderColor: "rgb(var(--color-border))" }}
                >
                  <td className="px-4 py-3">{t.identifier}</td>
                  <td className="px-4 py-3">{t.name}</td>
                  <td className="px-4 py-3">{formatDate(t.birth_date)}</td>

                  <td className="px-4 py-3">{t.score ?? "Chưa có"}</td>
                  <td className="px-4 py-3">{"Chưa kết nối"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="px-4 py-6 text-center muted"
                  colSpan={columns.length}
                >
                  Chưa có thí sinh nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div> */}
      {loading ? (
        <div>Đang tải</div>
      ) : (
        <Test room={roomDetails} initialCandidates={roomUsers} />
      )}

      {/* ✅ Modal hiển thị danh sách import */}
      <Dialog open={isImportOpen} onOpenChange={setIsImportOpen}>
        <DialogContent maxWidth="max-w-4xl">
          <DialogHeader title="" />
          <DialogTitle>Danh sách thí sinh từ Excel</DialogTitle>
          <Button variant="secondary" onClick={() => hanldeChoseExam()}>
            Chọn đề
          </Button>
          <div className="overflow-auto max-h-[60vh] mt-3">
            <table className="w-full text-sm border">
              <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
                <tr>
                  <th className="px-3 py-2 text-left">Mã định danh</th>
                  <th className="px-3 py-2 text-left">Tên</th>
                  <th className="px-3 py-2 text-left">Ngày sinh(yyyy-mm-dd)</th>
                  <th className="px-3 py-2 text-left">Đề</th>
                  <th className="px-3 py-2 text-left">Điểm</th>
                </tr>
              </thead>
              <tbody>
                {importedUsers.map((u, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-3 py-2">{u.identifier}</td>
                    <td className="px-3 py-2">{u.name}</td>
                    <td className="px-3 py-2">{u.birth_date}</td>
                    <td className="px-3 py-2">{u.exam_id ?? "—"}</td>
                    <td className="px-3 py-2">{u.score ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setIsImportOpen(false)}>
              Đóng
            </Button>
            <Button variant="default" onClick={() => handleSubmit()}>
              Xác nhận
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={isChoseExam} onOpenChange={setIsChoseExam}>
        <DialogContent maxWidth="max-w-md">
          <DialogHeader title="Chọn đề thi" />
          <div className="overflow-auto max-h-[60vh] mt-3">
            <table className="w-full text-sm border">
              <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
                <tr>
                  <th className="px-3 py-2 text-left">Tên đề</th>
                </tr>
              </thead>
              <tbody>
                {topics.map((u, i) => (
                  <tr
                    key={i}
                    className="border-t"
                    onClick={() => handleClickExam(u.id)}
                  >
                    <td className="px-3 py-2">{u.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Nội dung chọn đề thi */}
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setIsChoseExam(false)}>
              Đóng
            </Button>
            <Button
              variant="default"
              onClick={() => {
                toast.success("✅ Đề thi đã được chọn (demo)");
                setIsChoseExam(false);
              }}
            >
              Xác nhận
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoomUsers;
