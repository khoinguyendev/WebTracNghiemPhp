import type { Question } from "@/types/question";
import { useState, useEffect } from "react";

type Props = {
    index: number;
    question: Question;
    valueAnswer: string;
    handleAnswerSelect: (
        index: number,
        userAnswer: string,
        correctAnswer: string,
        is_correct: number
    ) => void;
};

export default function FillBlankInput({
    index,
    question,
    valueAnswer,
    handleAnswerSelect,
}: Props) {
    const [inputValue, setInputValue] = useState(valueAnswer || "");

    // đồng bộ khi prop thay đổi
    useEffect(() => {
        setInputValue(valueAnswer || "");
    }, [valueAnswer]);

    useEffect(() => {
        if (inputValue === "") return;

        const timeout = setTimeout(() => {
            handleAnswerSelect(
                index,
                inputValue,
                question.answers[0].content,
                question.answers[0].is_correct
            );
        }, 500); // 0.5s sau khi user ngưng nhập mới gọi

        return () => clearTimeout(timeout);
    }, [inputValue, question.id, handleAnswerSelect, question.answers]);

    return (
        <input
            type="text"
            className="w-full h-[36px] rounded-md border border-gray-300 
             bg-gray-50 px-3 text-sm text-gray-800
             placeholder-gray-400
             focus:border-green-400 focus:ring-2 focus:ring-green-300
             focus:outline-none transition"
            placeholder="Enter your answer..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
        />
    );
}
