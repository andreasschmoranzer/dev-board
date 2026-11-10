import { saveBoard } from "@/lib/api";
import type { BoardItem, Task } from "@/types/BoardItem";
import { toast } from "@/components/ui/toast";

export type BoardDetailAction =
  | {
      type: "UPDATE_BOARD_NAME";
      value: string;
    }
  | {
      type: "ADD_TASK" | "REMOVE_TASK" | "UPDATE_TASK";
      value: Task;
    };

export function useBoardDetailReducer(
  prevState: BoardItem,
  action: BoardDetailAction,
) {
  let updatedState: BoardItem;

  switch (action.type) {
    case "UPDATE_BOARD_NAME": {
      updatedState = { ...prevState, title: action.value };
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
        tasks: prevState.tasks.filter((t) => t.id !== action.value.id),
      };
      break;
    }

    case "UPDATE_TASK": {
      updatedState = {
        ...prevState,
        tasks: prevState.tasks.map((t) =>
          t.id === action.value.id ? action.value : t,
        ),
      };
      break;
    }

    default:
      updatedState = prevState;
      break;
  }

  saveBoard(updatedState);
  return updatedState;
}
