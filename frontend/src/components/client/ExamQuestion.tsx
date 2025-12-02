import { socket } from "@/admin/tables/socket";
import { getQuestionsByExam } from "@/api/question";
import type { AnswerChoice } from "@/client/page/ExamView";
import type { Question } from "@/types/question";
import { formatDateAmerica } from "@/utils/formatDate";
import { useCallback, useEffect, useRef, useState } from "react";
import ParentQuestionGroup from "./ParentQuestionGroup";
import CartQuestion from "./CartQuestion";
import QuestionSidebar from "./QuestionSidebar";

const ExamQuestion = ({
  candidate,
}: {
  candidate: { id:number, name: string; birth_date: string; identifier: string } | null;
}) => {
  const [isStartTopic, setIsStartTopic] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<AnswerChoice[]>([]);
  const [loading, setLoading] = useState(false);
  // refs để scroll tới câu hỏi
  const questionRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const scrollToQuestion = (index: number) => {
    questionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };
  function sortTree(data: Question[]): Question[] {
    return data.map((item) => ({
      ...item,
      children:
        item.children && item.children.length > 0
          ? sortTree(item.children).sort(
              (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0)
            )
          : [],
    }));
  }

  useEffect(() => {
    async function fetchData(id: number | string) {
      try {
        const res = await getQuestionsByExam(Number(id), {
          order: "orderIndex",
          direction: "ASC",
        });
        const newShortQuestionChildren = sortTree(res.questions);
        setQuestions(newShortQuestionChildren);
        const initialAnswers: AnswerChoice[] = newShortQuestionChildren.map(
          (q) => ({
            questionId: q.id,
            userAnswer: "",
            correctAnswer:
              q.type == "fill_blank" && q.children.length == 0
                ? q.answers[0].content
                : "",
            is_correct: 0,
            children:
              q.children.length > 0
                ? q.children.map((q) => ({
                    questionId: q.id,
                    userAnswer: "",
                    correctAnswer: q.type == "fill_blank" ? q.content : "",
                    is_correct: 0,
                    children: null,
                  }))
                : null,
          })
        );
        setAnswers(initialAnswers);
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    }

    socket.on("candidate.start_exam", (data) => {
      const d = data.candidate.find((c: any) => c.identifier === candidate?.identifier);
      fetchData(d?.exam_id);
      setIsStartTopic(true);
    });
   
    return () => {
      socket.off("candidate.start_exam");
    };
  }, []);
  const handleAnswerSelectGroup = useCallback(
    (index: number, children: AnswerChoice[]) => {
      setAnswers((prev) => {
        const updated = [...prev]; // clone 1 lần
        const current = updated[index];
        updated[index] = {
          ...current,
          children: children,
        };
        return updated;
      });
    },
    []
  );
  const handleAnswerSelect = useCallback(
    (
      index: number,
      userAnswer: string,
      correctAnswer: string,
      is_correct: number
    ) => {
      setAnswers((prev) => {
        const updated = [...prev]; // clone 1 lần
        const current = updated[index];
        updated[index] = {
          ...current,
          userAnswer,
          correctAnswer,
          is_correct,
        };
        return updated;
      });
    },
    []
  );
  const isAnswered = (index: number) => {
    if (!answers[index].children) {
      const val = answers[index].userAnswer;
      if (!val) return false;
      return true;
    } else {
      if (!answers[index].children.some((q) => !q.userAnswer)) {
        return true;
      }
      return false;
    }
  };
  return (
    <div>
      <div className="mt-4 p-4 border rounded-lg bg-gray-50">
        <p>
          <strong>Mã định danh:</strong> {candidate?.identifier}
        </p>
        <p>
          <strong>Tên:</strong> {candidate?.name}
        </p>

        <p>
          <strong>Ngày sinh:</strong>{" "}
          {formatDateAmerica(candidate?.birth_date || "")}
        </p>
      </div>
      {isStartTopic && questions.length > 0 ? (
        <div className="mt-6 flex gap-6 h-full">
          <div className="flex-1 space-y-6 overflow-y-auto pr-4 break-all w-full md:max-w-[70%]">
            {questions.map((q, index) => {
              return (
                <div
                  key={q.id}
                  ref={(el) => {
                    questionRefs.current[index] = el;
                  }}
                >
                  {q.children.length > 0 ? (
                    <ParentQuestionGroup
                      index={index}
                      question={q}
                      handleAnswerSelectGroup={handleAnswerSelectGroup}
                    />
                  ) : (
                    <CartQuestion
                      index={index}
                      showAnswerP={false}
                      valueAnswer={answers[index].userAnswer}
                      question={q}
                      handleAnswerSelect={handleAnswerSelect}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <QuestionSidebar
            answers={answers}
            isAnswered={isAnswered}
            questions={questions}
            showAnswerP={false}
            candidateId={candidate?.id}
            scrollToQuestion={scrollToQuestion}
          />
        </div>
      ) : (
        <p className="text-center mt-4 text-red-500">Chờ phát đề...</p>
      )}
    </div>
  );
};

export default ExamQuestion;
