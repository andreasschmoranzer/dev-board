import type {
  BoardItem,
  Task,
  InsertTask,
  UpdateBoard,
  UpdateTask,
  SelectBoard,
} from "@/types/BoardItem";
import supabase from "./db";

const LOCALSTORAGE_KEY_BOARDS: string = "kanban-boards";
const LOCALSTORAGE_KEY_USERNAME: string = "kanban-username";

export async function fetchBoardsFromSupabase(): Promise<BoardItem[]> {
  const { data: boards, error } = await supabase
    .from("boards")
    .select("*, tasks(*)");

  if (error) {
    console.error("Error fetching boards from Supabase:", error);
    return [];
  }

  console.log("Fetched boards from Supabase:", boards);

  return boards as BoardItem[];
}

export async function insertBoard(board: BoardItem): Promise<BoardItem | null> {
  const { data, error } = await supabase
    .from("boards")
    .upsert({ title: board.title, created_at: board.created_at })
    .select("*, tasks(*)")
    .single();

  if (error) {
    console.error("Boards insert error:", error);
    return null;
  }

  return data as BoardItem;
}

export async function deleteBoardFromSupabase(
  boardId: string,
): Promise<boolean> {
  const { error } = await supabase
    .from("boards")
    .delete()
    .eq("boardId", boardId);

  if (error) {
    console.error("Delete board error:", error);
    return false;
  }

  return true;
}

export async function getBoardByIdFromSupabase(
  id: string,
): Promise<BoardItem | undefined> {
  const { data, error } = await supabase.from("boards").select("*, tasks(*)");

  /* const {data, error} = await supabase.from("boards").select("*").eq("id", id).single() */

  if (error) {
    console.error("Selected board error:", error);
    return undefined;
  }

  const selectedBoard: SelectBoard | undefined = data?.find(
    (d) => d.boardId === id,
  );

  if (!selectedBoard) {
    console.error("Selected board error:", error);
    return undefined;
  }

  return selectedBoard as BoardItem;
}

export async function updateBoard(
  id: string,
  board: UpdateBoard,
): Promise<BoardItem | null> {
  const { data, error } = await supabase
    .from("boards")
    .update(board)
    .eq("boardId", id)
    .select("*, tasks(*)")
    .single();

  if (error) {
    console.error("Updated board error:", error);
    return null;
  }

  return data as BoardItem;
}

export async function insertTask(task: InsertTask): Promise<Task | null> {
  console.log(task);
  const { data, error } = await supabase
    .from("tasks")
    .insert(task)
    .select("*")
    .single();

  if (error) {
    console.error("Insert task error:", error);
    return null;
  }

  return data as Task;
}

export async function updateTask(
  id: string,
  task: UpdateTask,
): Promise<Task | null> {
  const { data, error } = await supabase
    .from("tasks")
    .update(task)
    .eq("taskId", id)
    .select("*")
    .single();

  if (error) {
    console.error("Updated task error:", error);
    return null;
  }

  return data as Task;
}

export async function deleteTask(id: string): Promise<boolean> {
  const { error } = await supabase.from("tasks").delete().eq("taskId", id);

  if (error) {
    console.error("Delete task error:", error);
    return false;
  }

  return true;
}

// LocalStorage

export function fetchBoardsFromLocalStorage(): BoardItem[] {
  const storedBoards = localStorage.getItem(LOCALSTORAGE_KEY_BOARDS);

  if (!storedBoards) {
    return [];
  }

  try {
    const boards: BoardItem[] = JSON.parse(storedBoards);
    return Array.isArray(boards)
      ? boards
      : []; /* Array.isArray(boards) prüft, ob das Ergebnis von JSON.parse tatsächlich ein Array ist. Ist das der Fall, wird boards zurückgegeben. Andernfalls wird ein leeres Array [] zurückgegeben. */
  } catch (error) {
    console.error("Boards im localStorage sind fehlerhaft:", error);
    return [];
  }
}

export function saveBoardsToLocalStorage(boards: BoardItem[]) {
  return localStorage.setItem(LOCALSTORAGE_KEY_BOARDS, JSON.stringify(boards));
}

export function getBoardById(id: string): BoardItem | undefined {
  const boards = fetchBoardsFromLocalStorage();
  return boards.find((board) => board.boardId === id);
}

export function checkIfBoardTitleIsInBoards(title: string): boolean {
  const boards = fetchBoardsFromLocalStorage();
  return boards.some((board) => board.title === title);
}

export function saveBoard(board: BoardItem): void {
  const boards = fetchBoardsFromLocalStorage();

  const updatedBoards = boards.map((item) => {
    if (item.boardId === board.boardId) {
      return board;
    } else {
      return item;
    }
  });

  console.log(updatedBoards);

  saveBoardsToLocalStorage(updatedBoards);
}

// Handle UserName Local Storage

export function fetchUserNameFromLocalStorage(): string {
  const storedUserName = localStorage.getItem(LOCALSTORAGE_KEY_USERNAME);

  if (!storedUserName) {
    return "Dein Name";
  }

  try {
    const userName: string = JSON.parse(storedUserName);
    if (userName === "") return "Dein Name";
    return typeof userName === "string" ? userName : "Dein Name";
  } catch (error) {
    console.error("UserName im localStorage ist fehlerhaft:", error);
    return "Dein Name";
  }
}

export function saveUserNameToLocalStorage(initialValue: string) {
  return localStorage.setItem(
    LOCALSTORAGE_KEY_USERNAME,
    JSON.stringify(initialValue),
  );
}
