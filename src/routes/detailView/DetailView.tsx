import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useFormInput } from "@/hooks/useFormInput";
import { ArrowLeft, Check, Pencil, X } from "lucide-react";
import { useReducer, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BoardColumnCard from "./components/BoardColumnCard";
import CreateTaskView from "@/components/layout/createView/CreateTaskView";
import { toast } from "@/components/ui/toast";
import { checkIfBoardTitleIsInBoards, getBoardById } from "@/lib/api";
import { useBoardDetailReducer } from "@/hooks/boardDetailReducer";
import type { Task } from "@/types/BoardItem";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";

function DetailView() {
  const { boardId } = useParams();

  const [editBoardName, setEditBoardName] = useState<boolean>(false);
  const [startDragging, setStartDragging] = useState<string | boolean>(false);
  const [displayCreateTaskView, setDisplayCreateTaskView] = useState<{
    isVisible: boolean;
    column: string;
  }>({ isVisible: false, column: "" });
  const selectedBoard = getBoardById(boardId ?? "");

  if (!selectedBoard) {
    return (
      <section className="w-[90%] max-w-96 mx-auto mt-6 sm:max-w-[unset]">
        <div className="flex flex-col gap-6 sm:items-start">
          <Link to={"/devboards/"} className="hover:cursor-pointer">
            <Button>
              <ArrowLeft size="20" />
            </Button>
          </Link>
          <em>Dieses Board wurde nicht gefunden!</em>
        </div>
      </section>
    );
  }

  const [board, dispatchBoard] = useReducer(
    useBoardDetailReducer,
    selectedBoard,
  );
  const [toEditTask, setToEditTask] = useState<Task | undefined>();

  const inputProps = useFormInput(selectedBoard.title);

  function changeBoardTitle() {
    if (!board || inputProps.value === "") {
      alert("Es fehlt der Board Title");
      return;
    }

    const titleIsInBoards: boolean = checkIfBoardTitleIsInBoards(
      inputProps.value,
    );

    if (titleIsInBoards) {
      toast.add({
        type: "error",
        description: "Der Board Title existiert bereits.",
        priority: "high",
      });

      return;
    }

    dispatchBoard({ type: "UPDATE_BOARD_NAME", value: inputProps.value });

    toast.add({
      type: "success",
      description: "Der Board Titel wurde erfolgreich geändert.",
    });

    setEditBoardName(false);
  }

  function handleAddNewTask(task: Task) {
    dispatchBoard({ type: "ADD_TASK", value: task });

    toast.add({
      type: "success",
      description: "Die Task " + task.title + " wurde hinzugefügt.",
    });

    setDisplayCreateTaskView({ isVisible: false, column: "" });
  }

  function handleUpdateTask(task: Task) {
    dispatchBoard({ type: "UPDATE_TASK", value: task });

    toast.add({
      type: "success",
      description: "Die Task " + task.title + " wurde erfolgreicht geupdatet.",
    });

    setDisplayCreateTaskView({ isVisible: false, column: "" });
    setToEditTask(undefined);
  }

  return (
    <BoardDetailViewContext.Provider
      value={{
        startDragging,
        displayCreateTaskView,
        board,
        toEditTask,

        setStartDragging: setStartDragging,
        setDisplayCreateTaskView,
        dispatchBoard,
        setToEditTask,
      }}
    >
      <div>
        {displayCreateTaskView?.isVisible && (
          <CreateTaskView
            onAddTask={handleAddNewTask}
            onUpdateTask={handleUpdateTask}
          />
        )}
        <section className="w-[90%] max-w-96 mx-auto mt-6 sm:max-w-[unset]">
          <div className="flex flex-col gap-6 sm:items-start">
            <div className="flex items-center gap-4">
              <Link to={"/devboards/"} className="hover:cursor-pointer">
                <Button>
                  <ArrowLeft size="20" />
                </Button>
              </Link>
              <div>
                {editBoardName ? (
                  <Input
                    type="text"
                    value={inputProps.value}
                    onChange={inputProps.handleChangeEvent}
                    className="font-bold"
                    autoFocus
                  />
                ) : (
                  <h1 className="font-bold">{inputProps.value}</h1>
                )}
              </div>
              {editBoardName ? (
                <div>
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={changeBoardTitle}
                  >
                    <Check />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      inputProps.setInputValue(board.title);
                      setEditBoardName(false);
                    }}
                  >
                    <X />
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" onClick={() => setEditBoardName(true)}>
                  <Pencil size="15" />
                </Button>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <BoardColumnCard
                boardTitle={"ToDo"}
                tasks={board.tasks.filter((task) => task.status === "ToDo")}
              />
              <BoardColumnCard
                boardTitle={"InProgress"}
                tasks={board.tasks.filter(
                  (task) => task.status === "InProgress",
                )}
              />
              <BoardColumnCard
                boardTitle={"Done"}
                tasks={board.tasks.filter((task) => task.status === "Done")}
              />
            </div>
          </div>
        </section>
      </div>
    </BoardDetailViewContext.Provider>
  );
}

export default DetailView;

/* const location = useLocation();
  const board = location.state as BoardItem;

  console.log(board.tasks); */

/* <BoardColumnCard title={"ToDo"} tasks={board.task.filter((task) => task.status === "ToDo")} */
