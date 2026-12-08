import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Check, Pencil, X } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BoardColumnCard from "./components/BoardColumnCard";
import CreateTaskView from "@/components/layout/createView/CreateTaskView";
import { toast } from "@/components/ui/toast";
import {
  deleteTask,
  getBoardByIdFromSupabase,
  insertTask,
  updateBoard,
  updateTask,
} from "@/lib/api";
import { useBoardDetailReducer } from "@/hooks/boardDetailReducer";
import type { InsertTask, Task, UpdateTask } from "@/types/BoardItem";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";
import { Skeleton } from "@/components/ui/skeleton";
import { CardContent, CardHeader } from "@/components/ui/card";

function DetailView() {
  const { boardId } = useParams();

  const [board, dispatchBoard] = useReducer(useBoardDetailReducer, undefined);
  const [unknownBoardId, setUnknownBoardId] = useState<boolean>(false);

  const [editBoardTitleValue, setEditBoardTitleValue] = useState<string>("");
  const [editBoardTitleView, setEditBoardTitleView] = useState<boolean>(false);
  const [startDragging, setStartDragging] = useState<string | boolean>(false);
  const [displayCreateTaskView, setDisplayCreateTaskView] = useState<{
    isVisible: boolean;
    column: "ToDo" | "InProgress" | "Done";
  }>({ isVisible: false, column: "ToDo" });
  const [toEditTask, setToEditTask] = useState<Task | undefined>(undefined);

  async function fetchBoard() {
    const selectedBoard = await getBoardByIdFromSupabase(boardId ?? "");

    if (!selectedBoard) {
      setUnknownBoardId(true);
      return;
    }

    dispatchBoard({ type: "SET_BOARD", value: selectedBoard });
  }

  useEffect(() => {
    fetchBoard();
  }, []);

  if (!board && !unknownBoardId) {
    return (
      <section className="w-[90%] max-w-96 mx-auto mt-6 sm:max-w-[unset]">
        <div className="flex flex-col gap-6 sm:items-start">
          <CardHeader className="flex gap-4 w-full">
            <Skeleton className="h-7 w-8 shrink-0 rounded-md bg-background " />
            <Skeleton className="h-7 w-34 rounded-md bg-background " />
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72 " />
            <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72 " />
            <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72 " />
          </CardContent>
        </div>
      </section>
    );
  }

  async function handleChangeBoardTitle() {
    if (!board) {
      alert("Es fehlt der Board Title");
      return;
    }

    const boardToUpdate = await updateBoard(board.boardId, {
      title: editBoardTitleValue,
    });

    if (boardToUpdate) {
      dispatchBoard({ type: "UPDATE_BOARD_NAME", value: editBoardTitleValue });
      toast.add({
        type: "success",
        description: "Der Board Titel wurde erfolgreich geändert.",
      });
      setEditBoardTitleView(false);
    }
  }

  async function handleAddNewTask(task: InsertTask) {
    const taskToInsert = await insertTask({
      ...task,
      boardId: boardId ?? "",
    });

    console.log(taskToInsert);

    if (taskToInsert) {
      dispatchBoard({ type: "ADD_TASK", value: taskToInsert });

      toast.add({
        type: "success",
        description: "Die Task " + task.title + " wurde hinzugefügt.",
      });

      setDisplayCreateTaskView({ isVisible: false, column: "ToDo" });
    }
  }

  async function handleUpdateTask(task: UpdateTask) {
    if (!task.taskId) {
      return;
    }

    const taskToUpdate = await updateTask(task.taskId, task);

    if (taskToUpdate) {
      dispatchBoard({ type: "UPDATE_TASK", value: taskToUpdate });

      toast.add({
        type: "success",
        description: "Die Task " + task.title + " wurde erfolgreich geupdatet.",
      });

      setDisplayCreateTaskView({ isVisible: false, column: "ToDo" });
      setToEditTask(undefined);
    }
  }

  async function handleDeleteTask(task: Task) {
    const taskToDelete = await deleteTask(task.taskId);

    if (taskToDelete) {
      dispatchBoard({ type: "REMOVE_TASK", value: task });

      toast.add({
        type: "error",
        description: "Die Task " + task.title + " wurde gelöscht.",
      });
    }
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
      <>
        {unknownBoardId ? (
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
        ) : (
          <>
            {displayCreateTaskView?.isVisible && (
              <CreateTaskView
                boardId={board?.boardId ?? boardId ?? ""}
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
                    {editBoardTitleView ? (
                      <Input
                        type="text"
                        value={editBoardTitleValue}
                        onChange={(e) => {
                          setEditBoardTitleValue(e.target.value);
                        }}
                        className="font-bold"
                        autoFocus
                      />
                    ) : (
                      <h1 className="font-bold">{board?.title}</h1>
                    )}
                  </div>
                  {editBoardTitleView ? (
                    <div>
                      <Button
                        variant="outline"
                        className="mr-2"
                        onClick={handleChangeBoardTitle}
                      >
                        <Check />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          dispatchBoard({
                            type: "UPDATE_BOARD_NAME",
                            value: editBoardTitleValue,
                          });
                          setEditBoardTitleView(false);
                        }}
                      >
                        <X />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setEditBoardTitleView(true);
                        setEditBoardTitleValue(board?.title ?? "");
                      }}
                    >
                      <Pencil size="15" />
                    </Button>
                  )}
                </div>
                <div className="w-full grid gap-4 sm:grid-cols-2 sm:max-w-200 lg:grid-cols-3 lg:max-w-300">
                  <BoardColumnCard
                    boardTitle={"ToDo"}
                    tasks={(board?.tasks ?? []).filter(
                      (task) => task.status === "ToDo",
                    )}
                    onDeleteTask={handleDeleteTask}
                    onUpdateTask={handleUpdateTask}
                  />
                  <BoardColumnCard
                    boardTitle={"InProgress"}
                    tasks={(board?.tasks ?? []).filter(
                      (task) => task.status === "InProgress",
                    )}
                    onDeleteTask={handleDeleteTask}
                    onUpdateTask={handleUpdateTask}
                  />
                  <BoardColumnCard
                    boardTitle={"Done"}
                    tasks={(board?.tasks ?? []).filter(
                      (task) => task.status === "Done",
                    )}
                    onDeleteTask={handleDeleteTask}
                    onUpdateTask={handleUpdateTask}
                  />
                </div>
              </div>
            </section>
          </>
        )}
      </>
    </BoardDetailViewContext.Provider>
  );
}

export default DetailView;
