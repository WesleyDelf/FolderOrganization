export interface Tournament {
  id: string;
  name: string;
  date: string;
  createdBy: string;
  players: string[];
  status: "pending" | "active" | "finished";
}