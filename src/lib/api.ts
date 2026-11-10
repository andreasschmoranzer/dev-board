import type { BoardItem } from "@/types/BoardItem";

const LOCALSTORAGE_KEY_BOARDS: string = "kanban-boards";
const LOCALSTORAGE_KEY_USERNAME: string = "kanban-username";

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

export function saveBoardsToLocalStorage(initialValue: BoardItem[]) {
  return localStorage.setItem(
    LOCALSTORAGE_KEY_BOARDS,
    JSON.stringify(initialValue),
  );
}

export function getBoardById(id: string): BoardItem | undefined {
  const boards = fetchBoardsFromLocalStorage();
  return boards.find((board) => board.id === id);
}

export function checkIfBoardTitleIsInBoards(title: string): boolean {
  const boards = fetchBoardsFromLocalStorage();
  return boards.some((board) => board.title === title);
}

export function saveBoard(board: BoardItem): void {
  const boards = fetchBoardsFromLocalStorage();

  const updatedBoards = boards.map((item) => {
    if (item.id === board.id) {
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
  console.log(storedUserName);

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
