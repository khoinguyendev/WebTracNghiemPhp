import type { Answer } from "@/types/answer";
import { request } from "./api";


export async function editAnswer(id:number,form:Array<Pick<Answer, "content" | "isCorrect" | "matchKey">>) {
    console.log(form)
    return request<Answer>(`answers/question-id/${id}/replace`, {
        method: "PUT",
        data: form,
        withAuth:true
    });
}
