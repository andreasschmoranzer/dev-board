import {
  Calendar,
  GripVertical,
  ListSortDescending,
  Trash,
  UserRoundCog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Task } from "@/types/BoardItem";
import { useContext } from "react";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";

function TaskCard({
  task,
  onDeleteTask,
}: {
  task: Task;
  onDeleteTask: (task: Task) => void;
}) {
  const { setStartDragging } = useContext(BoardDetailViewContext);
  const { setDisplayCreateTaskView } = useContext(BoardDetailViewContext);
  const { setToEditTask } = useContext(BoardDetailViewContext);

  function handleDragStart(e: React.DragEvent<HTMLButtonElement>) {
    setStartDragging(String(task.status));

    e.dataTransfer.setData("taskId", String(task.taskId));
    /* e.dataTransfer.setData(`taskId-${task.id}`, "") */

    const parent = e.currentTarget.closest(
      "[data-draggable-item]",
    ) as HTMLElement | null;
    if (!parent) return;

    e.dataTransfer.setDragImage(parent, 0, 0);
    e.dataTransfer.effectAllowed = "move";
  }

  function deleteTask(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    onDeleteTask(task);
  }

  return (
    <Card
      data-draggable-item
      id={String(task.taskId)}
      className="flex-row items-start w-full h-full px-2 hover:cursor-pointer"
      onClick={() => {
        setToEditTask(task);
        setDisplayCreateTaskView({
          isVisible: true,
          column: task.status as "ToDo" | "InProgress" | "Done",
        });
      }}
    >
      <Button
        variant="ghost"
        className="hover:cursor-grab"
        draggable={true}
        onDragStart={(e) => handleDragStart(e)}
      >
        <GripVertical />
      </Button>
      <div className="flex-1 min-w-0 pt-1 flex flex-col gap-1.5 h-full justify-between">
        <h2 className="block w-2/3 truncate font-bold text-sm">{task.title}</h2>
        {task.description && (
          <Button className="w-fit" size="sm">
            <ListSortDescending size="15" className="text-background" />
          </Button>
        )}
        <span className="flex items-center gap-2">
          <UserRoundCog size="15" />
          {task.responsibility}
        </span>
        <span className="flex items-center gap-2">
          {task.deadline ? (
            <>
              <Calendar size="15" />
              {new Date(task.deadline).toLocaleDateString("de-DE")}
            </>
          ) : (
            ""
          )}
        </span>
      </div>
      <Button variant="outline" onClick={(e) => deleteTask(e)}>
        <Trash />
      </Button>
    </Card>
  );
}

export default TaskCard;
