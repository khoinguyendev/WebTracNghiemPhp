import type { Topic } from "@/types/topic";
import { request } from "./api";


export async function getExams(query: QueryData) {
    return request<ResponsePage<Topic>>(`api/exams?page=${query.page}&size=${query.size}`, {
        method: "GET",
    });
}

export async function addExam(form: Pick<Topic, "title" | "description">) {
    return request<Topic>("/exams", {
        method: "POST",
        data: form,
        withAuth:true
    });
}
export async function editExam(id:number,form: Pick<Topic, "title" | "description">) {
    return request<Topic>(`/exams/${id}`, {
        method: "PATCH",
        data: form,
        withAuth:true
    });
}
export async function deleteExam(id:number) {
    return request<void>(`/exams/${id}`, {
        method: "DELETE",
        withAuth:true
    });
}

export type ResponsePage<T> = {
    data: T[],
    total: number,
    page: number,
    size: number,
    last_page: number
}

export type QueryData = {
    page?: number,
    size?: number,
    order?: string;
    direction?: 'ASC' | 'DESC' | 'asc' | 'desc'
    search?: string
}