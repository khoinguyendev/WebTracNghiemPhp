import type { Question } from "@/types/question";
import React, { useState } from "react";
import FillBlankInput from "./FillBlankInput";
import { CheckCircle2 } from "lucide-react";
import { renderContent } from "./QuestionContentType";


type Props = {
    index: number
    question: Question;
    valueAnswer: string;
    showOrder?:boolean;
    handleAnswerSelect: (
        index: number,
        userAnswer: string,
        correctAnswer: string,
        isCorrect: boolean) => void
}
const CartQuestion = React.memo(({ question, handleAnswerSelect, valueAnswer, index,showOrder=true }: Props) => {
    const isMultiple = question.type === "multi_answer";
    const [showAnswer,setShowAnswer] = useState(false);
    console.log("renderId", question.id)
    return (
        <div className="card p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
                {/* <div className="text-sm text-gray-600">
        Question {index + 1} of {questions.length}
      </div> */}
                {showOrder&&
                <div className="mt-1 text-base font-semibold break-words text-red-500">
                    Câu {index+1}:
                </div>        
                }    
            </div>

            {/* Content */}
            <div className="space-y-4">
                {renderContent(question)}
                {question.description && (
                    <p className="text-gray-600">{question.description}</p>
                )}

                {/* Answers */}
                {question.type === "fill_blank" ? (
                    <FillBlankInput handleAnswerSelect={handleAnswerSelect} index={index} question={question} valueAnswer={valueAnswer} />
                ) : (
                    question.answers?.length > 0 && (
                        <div className="space-y-3">
                            {question.answers.map((answer) => {
                                const isSelected = valueAnswer == answer.content;
                                return (
                                    <div
                                        key={answer.id}
                                        className={`flex items-center gap-3 p-2 rounded-lg border cursor-pointer transition-colors ${isSelected
                                            ? "border-blue-500 bg-blue-50"
                                            : "border-gray-200 hover:border-gray-300"
                                            }`}
                                        onClick={() =>
                                            handleAnswerSelect(index, answer.content, "", answer.isCorrect)
                                        }
                                    >
                                        <input
                                            type={isMultiple ? "checkbox" : "radio"}
                                            name={`question-${question.id}`}
                                            checked={isSelected}
                                            readOnly
                                            className="size-2"
                                        />
                                        <span className="flex-1">{answer.content}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )
                )}
                <button className="bg-success-50 text-theme-xs text-success-700 dark:bg-success-500/15 dark:text-success-500 inline-block rounded-sm px-2 py-0.5 font-medium" onClick={()=>setShowAnswer(!showAnswer)}>Xem đáp án</button>
                {showAnswer&& question.answers
                    .filter((q) => q.isCorrect)
                    .map((q) => (
                        <div
                            key={q.id}
                            className="flex items-center gap-3 rounded-md border px-3 py-2 text-sm border-green-300 bg-green-50"
                        >
                            <CheckCircle2 className="size-4 text-green-600" />
                            <div className="flex-1">{q.content}</div>
                        </div>
                    ))}
            </div>
        </div>
    )
})

export default CartQuestion

// function ParentQuestionGroup({ question }: { question: Question }) {
   
//     return (
//         <div className="card p-4">
//             <div className="flex items-start justify-between gap-4">
//                 <div>
//                     <div className="text-sm muted">Id câu hỏi: #{question.id} • {formatType(question.type)} • Parent</div>
//                     {renderContent(question)}
//                     {question.description && (
//                         <div className="mt-1 text-sm muted">{question.description}</div>
//                     )}
//                 </div>
//             </div>

//             {/* {question.type === 'matching' && question.answers && question.answers.length > 0 && (
//           <MatchingAnswers answers={question.answers} />
//         )} */}

//             {/* Children questions */}
//             <div className="mt-6">
//                 <div className="text-sm font-medium mb-3">Sub-questions ({question.children.length})</div>
//                 <div className="space-y-3 pl-4 border-l-2" style={{ borderColor: 'rgb(var(--color-border))' }}>
//                     {question.children.map((child,index) => (
//                         <ChildQuestion index={index} key={child.id} question={child} />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     )
// }

