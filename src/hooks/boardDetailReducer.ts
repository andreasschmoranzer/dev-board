import { saveBoard } from "@/lib/api";
import type { BoardItem, Task } from "@/types/BoardItem";

export type BoardDetailAction =
  | {
      type: "UPDATE_BOARD_NAME";
      value: string;
    }
  | {
      type: "ADD_TASK" | "REMOVE_TASK" | "UPDATE_TASK";
      value: Task;
    }
  | { type: "SET_BOARD"; value: BoardItem | undefined };

export function useBoardDetailReducer(
  prevState: BoardItem,
  action: BoardDetailAction,
) {
  let updatedState: BoardItem | undefined;

  switch (action.type) {
    case "UPDATE_BOARD_NAME": {
      updatedState = {
        ...prevState,
        title: action.value,
      };
      break;
    }

    case "ADD_TASK": {
      updatedState = {
        ...prevState,
        tasks: [action.value, ...prevState.tasks],
      };
      break;
    }

    case "REMOVE_TASK": {
      updatedState = {
        ...prevState,
        tasks: prevState.tasks.filter((t) => t.taskId !== action.value.taskId),
      };
      break;
    }

    case "UPDATE_TASK": {
      updatedState = {
        ...prevState,
        tasks: prevState.tasks.map((t) =>
          t.taskId === action.value.taskId ? action.value : t,
        ),
      };
      break;
    }

    case "SET_BOARD": {
      updatedState = action.value;

      break;
    }

    default:
      updatedState = prevState;
      break;
  }

  return updatedState;
}
