import type { User } from "./user";

export type Room = {
    id: string;
    name: string;
    time: number;
    status: string;
    created_at: string;
    updated_at: string;
    candidates: User[];
  };
  export type RoomDetails = {
    room: Room;
    total_candidates: number;
    
  }