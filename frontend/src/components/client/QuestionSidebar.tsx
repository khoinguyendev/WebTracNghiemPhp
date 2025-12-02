import { useEffect, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import type { Question } from "@/types/question";
import type { AnswerChoice } from "@/client/page/ExamView";
import ResultModal from "../modal/ResultModal";
import CountdownTimer from "./CountdownTimer";
import { socket } from "@/admin/tables/socket";

type Props = {
  questions: Question[];
  showAnswerP?: boolean;
  isAnswered: (index: number) => boolean;
  scrollToQuestion: (index: number) => void;
  answers: AnswerChoice[];
  candidateId?: number;
};
export default function QuestionSidebar({
  questions,
  isAnswered,
  scrollToQuestion,
  answers,
  candidateId,
  showAnswerP = true,
}: Props) {
  const [open, setOpen] = useState(false);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    
    socket.on("candidate.finnal-exam", (data) => {
      console.log("Nhận sự kiện finnal-exam từ server:", data);
      setFinished(true);
    });
    return () => {
      socket.off("candidate.finnal-exam");
    };
  }, []);
  return (
    <>
      {/* Nút mở ở mobile */}
      <button
        className="fixed top-1/2 left-2 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white shadow-md md:hidden"
        onClick={() => setOpen(true)}
      >
        <ChevronRight />
      </button>

      {/* Sidebar cho mobile */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-lg transform transition-transform duration-300 md:hidden
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Danh sách câu hỏi</h3>
          <button onClick={() => setOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nội dung */}
        <div className="p-4">
          <div className="grid grid-cols-5 gap-2 max-h-[60vh] overflow-y-auto">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => {
                  scrollToQuestion(index);
                  setOpen(false); // auto đóng sau khi chọn
                }}
                className={`aspect-square rounded-lg border text-sm font-medium transition-colors ${
                  isAnswered(index)
                    ? "border-green-500 bg-green-100 text-green-700"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-green-500 bg-green-100"></div>
              <span>Đã trả lời</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-gray-200"></div>
              <span>Chưa trả lời</span>
            </div>
          </div>

          <div className="mt-6">
            <ResultModal answers={answers} />
          </div>
        </div>
      </div>

      {/* Sidebar cố định cho desktop */}
      <div className="w-80 hidden md:block">
        <div className="card p-4 sticky top-40">
          {!showAnswerP && <CountdownTimer time={1} />}
          <h3 className="font-semibold m-4">Danh sách câu hỏi</h3>
          <div className="grid grid-cols-5 gap-2 max-h-[40vh] overflow-y-auto">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => scrollToQuestion(index)}
                className={`aspect-square rounded-lg border text-sm font-medium transition-colors ${
                  isAnswered(index)
                    ? "border-green-500 bg-green-100 text-green-700"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-green-500 bg-green-100"></div>
              <span>Đã trả lời</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-gray-200"></div>
              <span>Chưa trả lời</span>
            </div>
          </div>

          <div className="mt-6">
            <ResultModal
              answers={answers}
              showAnswerP={showAnswerP}
              finished={finished}
              candidateId={candidateId}
            />
          </div>
        </div>
      </div>
    </>
  );
}
