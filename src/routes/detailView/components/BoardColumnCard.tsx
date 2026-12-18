import { CircleFadingPlus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import TaskCard from "./TaskCard";
import { useContext, useState } from "react";
import type { Task } from "@/types/BoardItem";
import { Card } from "@/components/ui/card";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";
import { useOutletContext } from "react-router-dom";

type BoardColumnCardProps = {
  boardTitle: "ToDo" | "InProgress" | "Done";
  tasks: Task[];
  onDeleteTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
};

function BoardColumnCard({
  boardTitle,
  tasks,
  onDeleteTask,
  onUpdateTask,
}: BoardColumnCardProps) {
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);
  const { setDisplayCreateTaskView, board, startDragging, setStartDragging } =
    useContext(BoardDetailViewContext);
  const { isDark } = useOutletContext<{ isDark: boolean }>();

  const taskContent = tasks.map((task) => (
    <TaskCard key={task.taskId} task={task} onDeleteTask={onDeleteTask} />
  ));

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    const taskId: string = event.dataTransfer.getData("taskId");
    const selectedTask: Task | undefined = board?.tasks.find(
      (task) => task.taskId === taskId,
    );

    if (!selectedTask) {
      return;
    }

    console.log(boardTitle);

    onUpdateTask({ ...selectedTask, status: boardTitle });

    setStartDragging(false);
    setIsDraggingOver(false);
  }

  function displayBoardColumnContent() {
    if (startDragging && startDragging !== boardTitle) {
      return (
        <>
          <Card
            className={`absolute inset-0 top-2 bottom-2 left-2 right-2 bg-background/90 flex flex-row justify-center items-center gap-2 ${isDraggingOver && "border border-primary"}`}
          >
            <CircleFadingPlus />
            <p>Hier ablegen</p>
          </Card>
          {tasks && tasks.length !== 0 && taskContent}
        </>
      );
    } else if (!tasks || tasks.length === 0) {
      return (
        <em className="text-sm font-medium mt-6">Keine Tasks vorhanden</em>
      );
    } else {
      return taskContent;
    }
  }

  return (
    <div
      data-attribute={boardTitle}
      className={`bg-background border ${isDark && "border-primary/30"} rounded-lg hover:shadow-[0_25px_50px_-12px_color-mix(in_oklab,var(--primary)_40%,transparent)] transition-all duration-300 ease-in-out`}
      onDragEnter={() => setIsDraggingOver(true)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragEnd={() => setIsDraggingOver(false)}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(e) => handleDrop(e)}
    >
      <div className="flex justify-between items-center">
        <div className="inline-flex items-baseline p-4">
          <h3 className="font-semibold text-sm">{boardTitle}</h3>
          <span className="ml-2 text-sm font-medium">{tasks.length}</span>
        </div>
        <Button
          variant="ghost"
          className="mr-4"
          onClick={() =>
            setDisplayCreateTaskView({ isVisible: true, column: boardTitle })
          }
        >
          <Plus size="20" />
        </Button>
      </div>
      <div className="p-2 h-56 flex flex-col gap-2 items-center relative overflow-y-auto scrollbar-none lg:h-96">
        {displayBoardColumnContent()}
      </div>
    </div>
  );
}

export default BoardColumnCard;

/* className={`absolute inset-0 top-2 bottom-2 left-2 right-2 bg-background/90 flex flex-row justify-center items-center gap-2 ${isDraggingOver && "border border-primary"}`} */
