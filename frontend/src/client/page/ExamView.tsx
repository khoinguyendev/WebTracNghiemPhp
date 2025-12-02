import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import type { Question } from "@/types/question";
import CartQuestion from "@/components/client/CartQuestion";
import ParentQuestionGroup from "@/components/client/ParentQuestionGroup";
import { getQuestionsByExam } from "@/api/question";
import QuestionSidebar from "@/components/client/QuestionSidebar";
export type AnswerChoice = {
  questionId: number;
  userAnswer: string ; 
  correctAnswer: string;
  is_correct: number;
  children:AnswerChoice[]|null,
};
export default function ExamView() {
  const { id } = useParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<AnswerChoice[]>([]);
  const [loading, setLoading] = useState(true);

  function sortTree(data: Question[]): Question[] {
    return data.map(item => ({
      ...item,
      children: item.children && item.children.length > 0 
        ? sortTree(item.children).sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
        : []
    }));
  }

  // refs để scroll tới câu hỏi
  const questionRefs = useRef<Record<number, HTMLDivElement | null>>({});
  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await getQuestionsByExam(Number(id),{order:"orderIndex",direction:"ASC"});
        const newShortQuestionChildren=sortTree(res.questions);
        setQuestions(newShortQuestionChildren);
        const initialAnswers: AnswerChoice[] = newShortQuestionChildren.map((q) => ({
          questionId: q.id,
          userAnswer: "",
          correctAnswer: q.type == "fill_blank"&&q.children.length==0? q.answers[0].content : "",
          is_correct: 0,
          children:q.children.length>0? q.children.map((q) => ({
            questionId: q.id,
            userAnswer: "",
            correctAnswer: q.type == "fill_blank" ? q.content : "",
            is_correct: 0,
            children:null,
          })):null
        }));
        setAnswers(initialAnswers);
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, [id]);
  console.log(answers)
  const handleAnswerSelect = useCallback(
    (
      index: number,
      userAnswer: string,
      correctAnswer: string,
      is_correct: number
    ) => {
      console.log({index,userAnswer,correctAnswer,is_correct});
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


  const handleAnswerSelectGroup = useCallback(
    (
      index: number,
      children:AnswerChoice[],
    ) => {
      setAnswers((prev) => {
        const updated = [...prev]; // clone 1 lần
        const current = updated[index];
        updated[index] = {
          ...current,
          children:children
        };
        return updated;
      });
    },
    []
  );



  const isAnswered = (index: number) => {
    if(!answers[index].children){
      const val = answers[index].userAnswer;
      if (!val) return false;
      return true;
    }else{
      if(!answers[index].children.some((q)=>!q.userAnswer)){
        return true;
      }
      return false;
    }
   
  };

  const scrollToQuestion = (index: number) => {
    questionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading questions...</div>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">No questions available for this exam.</div>
      </div>
    );
  }

  return (
    <div className="flex gap-6 h-full">
      {/* Questions Area - 70% */}
      <div className="flex-1 space-y-6 overflow-y-auto pr-4 break-all w-full md:max-w-[70%]">
        {questions.map((q, index) => {

          return (
            <div
              key={q.id}
              ref={(el) => {
                questionRefs.current[index] = el;
              }}

            >
              {
                q.children.length > 0 ?
                  <ParentQuestionGroup index={index} question={q} handleAnswerSelectGroup={handleAnswerSelectGroup} />
                  : <CartQuestion index={index} valueAnswer={answers[index].userAnswer} question={q} handleAnswerSelect={handleAnswerSelect} />
              }
            </div>
          );
        })}
      </div>

      <QuestionSidebar answers={answers} isAnswered={isAnswered} questions={questions} scrollToQuestion={scrollToQuestion}/>
    </div>
  );
}


