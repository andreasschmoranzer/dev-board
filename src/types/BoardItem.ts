export interface BoardItem {
  id: string;
  title: string;
  tasks: Task[];
}

export interface Task {
  id: string;
  status: "ToDo" | "InProgress" | "Done";
  title: string;
  description?: string;
  responsibility?: string;
  deadline?: Date | undefined;
}
