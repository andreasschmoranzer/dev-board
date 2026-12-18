import type { BoardItem } from "@/types/BoardItem";

export type BoardsManagementAction =
  | {
      type: "ADD_BOARD" | "UPDATE_BOARD" | "REMOVE_BOARD";
      value: BoardItem;
    }
  | { type: "SET_BOARDS"; value: BoardItem[] };

export function useBoardsManagementReducer(
  prevBoards: BoardItem[] | undefined,
  action: BoardsManagementAction,
) {
  if (!prevBoards) {
    prevBoards = [];
  }

  let updatedBoards: BoardItem[] = prevBoards;

  switch (action.type) {
    case "ADD_BOARD": {
      updatedBoards = [action.value, ...prevBoards];
      break;
      /* return updatedBoards; */
    }
    case "UPDATE_BOARD": {
      updatedBoards = prevBoards.map((board) =>
        board.boardId === action.value.boardId ? action.value : board,
      );
      break;
      /* return updatedBoards; */
    }
    case "REMOVE_BOARD": {
      updatedBoards = prevBoards.filter(
        (board) => board.boardId !== action.value.boardId,
      );
      break;
      /* return updatedBoards; */
    }
    case "SET_BOARDS": {
      updatedBoards = action.value;
      break;
    }
    default: {
      updatedBoards = prevBoards;
      break;
      /* return updatedBoards; */
    }
  }

  /* saveBoardsToLocalStorage(updatedBoards); */

  return updatedBoards;
}
