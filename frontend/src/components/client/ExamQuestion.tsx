import { socket } from "@/admin/tables/socket";
import { formatDateAmerica } from "@/utils/formatDate";
import { useEffect, useState } from "react";

const ExamQuestion = ({
  candidate,
}: {
  candidate: { name: string; birth_date: string } | null;
}) => {
  const [isStartTopic, setIsStartTopic] = useState(false);
  useEffect(() => {
    socket.on("candidate.start_exam", (data) => {
      console.log("Nhận sự kiện startExam từ server:", data);

      setIsStartTopic(true);
    });
  }, []);
  return (
    <div>
      <div className="mt-4 p-4 border rounded-lg bg-gray-50">
      <p>
        <strong>Tên:</strong> {candidate?.name}
      </p>
      <p>
        <strong>Ngày sinh:</strong>{" "}
        {formatDateAmerica(candidate?.birth_date || "")}
      </p>
    </div>
      {isStartTopic ? (
        <div className="mt-6 p-4 border rounded-lg bg-white">
          <h2 className="text-xl font-semibold mb-4">Bắt đầu làm bài thi</h2>
        </div>
      ) : (
        <p className="text-center mt-4 text-red-500">Chờ phát đề...</p>
      )}
    </div>
  );
};

export default ExamQuestion;
