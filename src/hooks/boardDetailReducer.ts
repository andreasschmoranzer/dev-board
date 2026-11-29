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
  | { type: "SET_BOARD"; value: BoardItem };

export function useBoardDetailReducer(
  prevState: BoardItem | undefined,
  action: BoardDetailAction,
): BoardItem | undefined {
  let updatedState: BoardItem | undefined;

  switch (action.type) {
    case "UPDATE_BOARD_NAME": {
      updatedState = prevState
        ? {
            ...prevState,
            title: action.value,
          }
        : prevState;
      break;
    }

    case "ADD_TASK": {
      updatedState = prevState
        ? {
            ...prevState,
            tasks: [action.value, ...prevState.tasks],
          }
        : prevState;
      break;
    }

    case "REMOVE_TASK": {
      updatedState = prevState
        ? {
            ...prevState,
            tasks: prevState.tasks.filter(
              (t) => t.taskId !== action.value.taskId,
            ),
          }
        : prevState;
      break;
    }

    case "UPDATE_TASK": {
      updatedState = prevState
        ? {
            ...prevState,
            tasks: prevState.tasks.map((t) =>
              t.taskId === action.value.taskId ? action.value : t,
            ),
          }
        : prevState;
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
