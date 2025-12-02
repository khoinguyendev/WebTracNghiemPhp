export type User = {
  id: number;
  name: string;
  identifier: string;
  birth_date: string;
  room_id: string;
  score: number | null;
  exam_id: number | null;
  graded: boolean;
  status: "pending" | "verified" | "left";
  created_at: string;
  updated_at: string;
};
