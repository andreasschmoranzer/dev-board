import type { BoardItem } from "@/types/BoardItem";
import { saveBoardsToLocalStorage } from "../lib/api";
import { toast } from "@/components/ui/toast";

export type BoardsManagementAction = {
  type: "ADD_BOARD" | "UPDATE_BOARD" | "REMOVE_BOARD";
  value: BoardItem;
};

export function useBoardsManagementReducer(
  prevBoards: BoardItem[],
  action: BoardsManagementAction,
) {
  let updatedBoards: BoardItem[];

  switch (action.type) {
    case "ADD_BOARD": {
      const findDuplicate: boolean = prevBoards.some(
        (board) => board.title === action.value.title,
      );

      if (findDuplicate) {
        updatedBoards = prevBoards;
        console.log("break");
        break;
      }

      updatedBoards = [action.value, ...prevBoards];
      break;
      /* return updatedBoards; */
    }
    case "UPDATE_BOARD": {
      updatedBoards = prevBoards.map((board) =>
        board.id === action.value.id ? action.value : board,
      );
      break;
      /* return updatedBoards; */
    }
    case "REMOVE_BOARD": {
      updatedBoards = prevBoards.filter(
        (board) => board.id !== action.value.id,
      );
      break;
      /* return updatedBoards; */
    }
    default: {
      updatedBoards = prevBoards;
      break;
      /* return updatedBoards; */
    }
  }

  saveBoardsToLocalStorage(updatedBoards);
  return updatedBoards;
}
