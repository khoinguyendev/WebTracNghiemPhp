import { request } from "./api";
import type { ImportedUser } from "@/admin/tables/RoomUsers";
import type { RoomDetails } from "@/types/room";

export async function getRoomUsersById(id: string) {
  return request<RoomDetails>(`api/rooms/${id}/details`, {
    method: "GET",
    withAuth: true,
  });
}

export async function addRoomUsers(candidates: ImportedUser[]) {
  return request<any>("api/exam-candidates/bulk", {
    method: "POST",
    data: { candidates },
    withAuth: true,
  });
}
export async function checkUser(id: string, identifier: string) {
  return request<any>(
    `api/exam-candidates/check?identifier=${identifier}&roomId=${id}`,
    {
      method: "GET",
    }
  );
}

export async function updateScore({score, id}: {score: number; id: number}) {
  return request<any>(`api/exam-candidates/${id}/score`, {
    method: "PUT",
    data: {score},
    withAuth: true,
  });
}
export async function deleteExam(id: number) {
  return request<void>(`/exams/${id}`, {
    method: "DELETE",
    withAuth: true,
  });
}

export type ResponsePage<T> = {
  data: T[];
  total: number;
  page: number;
  size: number;
  last_page: number;
};

export type QueryData = {
  page?: number;
  size?: number;
  order?: string;
  direction?: "ASC" | "DESC" | "asc" | "desc";
  search?: string;
};
