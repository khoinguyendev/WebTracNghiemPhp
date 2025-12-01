import type { CreateQuestion, Question } from "@/types/question";
import { request } from "./api";
import type { QueryData } from "./exam";



export async function addQuestion(form:CreateQuestion) {
    return request<Question>("/questions", {
        method: "POST",
        data: form,
        withAuth:true
    });
}

export async function getQuestionsByExam(examId:number,query?:QueryData) {
    return request<Question[]>(`/questions/exams/${examId}`, {
        method: "GET",
        params:query
    });
}

export async function editQuestion(id:number,form:Pick<Question, "content" | "description"|"orderIndex">) {
    return request<Question>(`/questions/${id}`, {
        method: "PATCH",
        data: form,
        withAuth:true
    });
}

export async function deleteQuestion(id:number) {
    return request<void>(`/questions/${id}`, {
        method: "DELETE",
        withAuth:true
    });
}