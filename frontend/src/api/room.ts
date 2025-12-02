import { request } from "./api";
import type { Room } from "@/types/room";

export async function getRooms(query: QueryData) {
  return request<ResponsePage<Room>>(
    `api/rooms?page=${query.page}&size=${query.size}`,
    {
      method: "GET",
      withAuth: true,
    }
  );
}

export async function addRoom(form: Pick<Room, "name" | "time">) {
  return request<Room>("api/rooms", {
    method: "POST",
    data: form,
    withAuth: true,
  });
}
export async function checkRoom(id: string) {
  return request<any>(`api/rooms/${id}/check`, {
    method: "GET",
  });
}
export async function deleteRoom(id: string) {
  return request<void>(`api/rooms/${id}`, {
    method: "DELETE",
    withAuth: true,
  });
}
export async function updateRoom({status, id}: {status: string; id: string}) {
  return request<Room>(`api/rooms/${id}/status`, {
    method: "PUT",
    data: {status},
    withAuth: true,
  });
}
export async function updateRoomF({status, id}: {status: string; id: string}) {
  return request<Room>(`api/rooms/${id}/statusf`, {
    method: "PUT",
    data: {status},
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
