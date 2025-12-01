import type { Answer } from "./answer";

export type Question={
    id:number,
    parent:number|null,
    children:Question[]|[],
    content:string,
    contentType:ContentType ,
    description:string|null,
    type:string,
    answers:Answer[],
    orderIndex:number|null,
    createdAt: string;
    updatedAt: string;
}

export type ContentType="docx" | "image" | "mp3"
export type QuestionType = "multiple_choice" | "multi_answer" | "fill_blank" | "matching";

export type CreateQuestion={
    content:string;
    examId:number;
    type:QuestionType;
    orderIndex:number;
    description:string;
    children?:CreateQuestion[]|null;
    answers?:CreateAnswer[]|null;
    contentType:ContentType
}

export type CreateAnswer={
    content:string;
    isCorrect:boolean;
}