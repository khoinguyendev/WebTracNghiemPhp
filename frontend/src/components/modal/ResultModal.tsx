import { useEffect, useState } from "react";
import Button from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import type { AnswerChoice } from "@/client/page/ExamView";
import { updateScore } from "@/api/room-user";

type Props = {
  answers: AnswerChoice[];
  showAnswerP?: boolean;
  finished?: boolean;
  candidateId?: number;
};

const ResultModal = ({
  answers,
  showAnswerP = true,
  finished = false,
  candidateId,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const answerted = (answer: AnswerChoice) => {
    if (answer.children) {
      return answer.children.some((i) => i.userAnswer == "");
    } else {
      return answer.userAnswer == "";
    }
  };

  const countCorrect = (answers: AnswerChoice[]): [number, number] => {
    let count = 0; // số đúng
    let n = 0; // tổng số

    for (const ans of answers) {
      n++; // mỗi AnswerChoice tính là 1

      if (ans.correctAnswer) {
        if (
          ans.userAnswer?.toString().toLowerCase().trim() ===
          ans.correctAnswer.toLowerCase().trim()
        ) {
          count++;
        }
      } else if (ans.is_correct) {
        count++;
      }

      if (ans.children && ans.children.length > 0) {
        const [childCount, childN] = countCorrect(ans.children);
        count += childCount;
        n += childN;
      }
    }
    
    return [count, n];
  };
  function tinhDiem(n:number, s:number) {
    if (n === 0) return 0; // tránh chia cho 0

    const diem = (s / n) * 10;
    return Math.round(diem * 10) / 10; // làm tròn 1 chữ số thập phân
  }
  useEffect(() => {
    async function fetchData(id: number | string, score: number) {
      setLoading(true);
      try {
        const res = await updateScore({ score: score, id: Number(id) });
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    }
    if (finished) {
      const [c, n] = countCorrect(answers);
      const diem = tinhDiem(n, c);
      fetchData(candidateId||0,diem)
      setCorrect(c);
      setTotal(n);
      setNotice(`Bạn làm được ${c} / ${n} câu`);
      setOpen(true);
    }
  }, [finished]);

  const handleSubmit = () => {
    if (answers.some(answerted)) {
      setNotice("Vui lòng trả lời hết câu hỏi");
    } else {
      const [c, n] = countCorrect(answers);
      setCorrect(c);
      setTotal(n);
      setNotice(`Bạn làm được ${c} / ${n} câu`);
    }
  };

  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {showAnswerP && (
        <DialogTrigger asChild>
          <Button
            onClick={() => handleSubmit()}
            className="w-full"
            variant="destructive"
          >
            Nộp bài
          </Button>
        </DialogTrigger>
      )}

      <DialogContent
        aria-label="Confirm action"
        className="max-h-[90vh] overflow-y-auto"
      >
        <DialogTitle>Kết quả</DialogTitle>
        <DialogDescription className="sr-only">
          Kết quả làm bài
        </DialogDescription>
        <div className="text-center space-y-4">
          <p>{notice}</p>

          {/* Progress bar */}
          {total > 0 && (
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          )}

          {total > 0 && (
            <p className="text-sm font-semibold">
              {percent}% chính xác ({correct}/{total})
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResultModal;
