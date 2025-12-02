import { useEffect, useState } from "react";
import { socket } from "./socket";
import { formatDateAmerica } from "@/utils/formatDate";
import type { User } from "@/types/user";
import YesNo from "@/components/client/YesNo";
import type { Room } from "@/types/room";
import Submit from "@/components/client/Submit";
import ExportExcel from "@/components/admin/ExportExcel";
export interface Candidate {
  id: number;
  identifier: string;
  name: string;
  birth_date?: string;
  score?: number;
  status: "pending" | "verified" | "left";
}
interface RoomProps {
  room: Room;
  initialCandidates: User[]; // dữ liệu ban đầu từ backend
}

export default function Room({ room, initialCandidates }: RoomProps) {
  const [candidates, setCandidates] = useState<User[]>(() =>
    initialCandidates.map((c) => ({ ...c, status: "pending" }))
  );
  console.log("Initial candidates:", candidates);
  useEffect(() => {
    // Join room khi vào component
    socket.emit("joinRoom", `room.${room.id}`);
    //Lấy danh sách thí sinh đã kết nối
    socket.on("roomData", (currentCandidates: User[]) => {
      const verifiedIds = new Set(currentCandidates.map((item) => item.id));
      const newList = candidates.map((item) => ({
        ...item,
        status: verifiedIds.has(item.id) ? "verified" : item.status,
      }));
      setCandidates(newList);
    });
    // Khi thí sinh được xác thực
    socket.on("candidate.verified", (updatedCandidate: User) => {
      setCandidates((prevCandidates) =>
        prevCandidates.map((c) =>
          c.identifier === updatedCandidate.identifier
            ? { ...updatedCandidate, status: "verified" }
            : c
        )
      );
      // console.log("Updated candidate:", updatedCandidate);
    });

    // Khi thí sinh rời phòng
    socket.on("candidate.left", (updatedCandidate: string) => {
      setCandidates((prevCandidates) =>
        prevCandidates.map((c) =>
          c.identifier === updatedCandidate ? { ...c, status: "left" } : c
        )
      );
      // console.log("Left candidate:", updatedCandidate);
    });
    socket.on("candidate.score_updated", (data) => {
      console.log("Cập nhật điểm thí sinh:", data);
      setCandidates((prevCandidates) =>
        prevCandidates.map((c) =>
          c.id === data.candidateId ? { ...c, score: data.score } : c
        )
      );
     
    });
    // Cleanup: rời phòng khi unmount
    return () => {
      socket.emit("leaveRoom", { room: `room.${room.id}`, identifier: null });
      socket.off("candidate.verified");
      socket.off("candidate.left");
      socket.off("roomData");
      socket.off("candidate.score_updated");
    };
  }, [room.id]);

  return (
    <div className="card overflow-auto p-4">
      <div className="mb-4">
        <div className="flex gap-2">
          <YesNo room={room} />
          <Submit room={room} />
          <ExportExcel candidates={candidates} />
        </div>
      </div>
      <table className="w-full text-sm border">
        <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
          <tr>
            <th className="px-4 py-2 text-left">Mã định danh</th>
            <th className="px-4 py-2 text-left">Tên</th>
            <th className="px-4 py-2 text-left">Ngày sinh</th>
            <th className="px-4 py-2 text-left">Mã Đề</th>

            <th className="px-4 py-2 text-left">Điểm</th>
            <th className="px-4 py-2 text-left">Tình trạng</th>
          </tr>
        </thead>
        <tbody>
          {candidates.length > 0 ? (
            candidates.map((c) => (
              <tr key={c.identifier} className="border-t">
                <td className="px-4 py-2">{c.identifier}</td>
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">
                  {c.birth_date ? formatDateAmerica(c.birth_date) : "-"}
                </td>
                <td className="px-4 py-2">{c.exam_id}</td>
                <td className="px-4 py-2">{c.score ?? "Chưa có"}</td>
                <td
                  className={`px-4 py-2 ${
                    c.status === "verified" ? "text-green-600" : "text-gray-600"
                  } font-medium`}
                >
                  {c.status === "verified" ? "Đã kết nối" : "Chưa kết nối"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="px-4 py-6 text-center muted" colSpan={5}>
                Chưa có thí sinh nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
