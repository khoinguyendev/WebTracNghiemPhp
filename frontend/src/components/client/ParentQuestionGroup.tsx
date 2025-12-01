import type { Question } from "@/types/question"
import {  renderContent } from "./QuestionContentType"
import CartQuestion from "./CartQuestion"
import React, { useCallback, useEffect, useState } from "react"
import type { AnswerChoice } from "@/client/page/ExamView"

type Props = {
    index: number,
    question: Question,
    handleAnswerSelectGroup: (
        index: number,
        children: AnswerChoice[],
    ) => void
}
const ParentQuestionGroup = React.memo(({ question, index, handleAnswerSelectGroup }: Props) => {
    if (!question) return;
    const [answers, setAnswers] = useState<AnswerChoice[]>(() => question.children.map((q) => ({
        questionId: q.id,
        userAnswer: "",
        correctAnswer: q.type == "fill_blank" ? q.content : "",
        isCorrect: false,
        children: null

    })));
    const handleAnswerSelectChldren = useCallback(
        (
            index: number,
            userAnswer: string,
            correctAnswer: string,
            isCorrect: boolean
        ) => {
            setAnswers((prev) => {
                const updated = [...prev]; // clone 1 lần
                const current = updated[index];
                updated[index] = {
                    ...current,
                    userAnswer,
                    correctAnswer,
                    isCorrect,
                };
                return updated;
            });
        },
        []
    );
    useEffect(() => {
        if (!answers.some((q) => !q.userAnswer)) {
            handleAnswerSelectGroup(index, answers);
        }
    }, [answers])

    return (
        <div className="card p-4">
<div className="mt-1 text-base font-semibold break-words text-red-500">
                    Câu {index+1}:
                </div>     
            <div className="flex items-center justify-center gap-4">
                <div>
                    {renderContent(question)}
                    {question.description && (
                        <div className="mt-1 text-sm muted">{question.description}</div>
                    )}
                </div>
            </div>

            {/* {question.type === 'matching' && question.answers && question.answers.length > 0 && (
          <MatchingAnswers answers={question.answers} />
        )} */}

            {/* Children questions */}
            <div className="mt-6">
                <div className="text-sm font-medium mb-3">Câu hỏi: ({question.children.length})</div>
                <div className="space-y-3 pl-4 border-l-2" style={{ borderColor: 'rgb(var(--color-border))' }}>
                    {question.children.map((child, index) => (
                        <CartQuestion key={child.id} index={index} showOrder={false} valueAnswer={answers[index].userAnswer} question={child} handleAnswerSelect={handleAnswerSelectChldren} />
                    ))}
                </div>
            </div>
        </div>
    )
})

export default ParentQuestionGroup