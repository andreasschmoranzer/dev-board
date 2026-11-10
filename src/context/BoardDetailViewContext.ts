import type { BoardDetailAction } from "@/hooks/boardDetailReducer";
import type { BoardItem, Task } from "@/types/BoardItem";
import React, { createContext } from "react";

export const BoardDetailViewContext = createContext<{
  startDragging: string | boolean;
  displayCreateTaskView: { isVisible: boolean; column: string };
  board: BoardItem;
  toEditTask: Task | undefined;

  setStartDragging: React.Dispatch<React.SetStateAction<string | boolean>>;
  setDisplayCreateTaskView: React.Dispatch<
    React.SetStateAction<{ isVisible: boolean; column: string }>
  >;
  dispatchBoard: React.ActionDispatch<[action: BoardDetailAction]>;
  setToEditTask: React.Dispatch<React.SetStateAction<Task | undefined>>;
}>({
  startDragging: false,
  displayCreateTaskView: { isVisible: false, column: "" },
  board: {
    id: "",
    title: "",
    tasks: [
      {
        id: "",
        status: "",
        title: "",
      },
    ],
  },
  toEditTask: undefined,
  setStartDragging: () => {},
  setDisplayCreateTaskView: () => {},
  dispatchBoard: () => {},
  setToEditTask: () => {},
});
