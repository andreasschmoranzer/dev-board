import type { Database } from "./database.types";

/* export interface BoardItem {
  boardId: string;
  title: string;
  created_at?: string;
  tasks: Task[];
} */

/* export interface Task {
  taskId: string;
  boardId: string;
  status: "ToDo" | "InProgress" | "Done" | string | boolean | null;
  title: string;
  description?: string;
  responsibility?: string;
  deadline?: Date | undefined;
} */

export type BoardItem = Database["public"]["Tables"]["boards"]["Row"] & {
  tasks: Task[];
};

export type UpdateBoard = Partial<
  Database["public"]["Tables"]["boards"]["Row"]
>;

export type SelectBoard = Database["public"]["Tables"]["boards"]["Row"] & {
  tasks: Database["public"]["Tables"]["tasks"]["Row"][];
};

export type Task = Database["public"]["Tables"]["tasks"]["Row"] & {
  status: "ToDo" | "InProgress" | "Done";
};

export type InsertTask = Database["public"]["Tables"]["tasks"]["Insert"];
/* export type InsertTask = Omit<Task, "taskId" | "created_at">; */

export type UpdateTask = Database["public"]["Tables"]["tasks"]["Update"];
