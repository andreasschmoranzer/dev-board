import { ChevronDownIcon, X } from "lucide-react";
import { Button } from "../../ui/button";
import { useContext, useState } from "react";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import type { Task } from "@/types/BoardItem";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";
import { UserNameContext } from "@/context/UserNameContext";
import { toast } from "@/components/ui/toast";

type CreateTaskViewProps = {
  boardId: string;
  onAddTask: (task: Task) => void;
  onUpdateTask: (task: Task) => void;
};

function CreateTaskView({
  boardId,
  onAddTask,
  onUpdateTask,
}: CreateTaskViewProps) {
  const { userName } = useContext(UserNameContext);
  const { toEditTask, setToEditTask } = useContext(BoardDetailViewContext);

  const [taskTitle, setTaskTitle] = useState<string>(
    toEditTask ? toEditTask.title : "",
  );
  const [taskDescription, setTaskDescription] = useState<string | undefined>(
    toEditTask?.description ?? "",
  );
  const [taskResponsibility, setTaskResponsibility] = useState<
    string | undefined
  >(toEditTask?.responsibility ?? "");
  const [date, setDate] = useState<Date | undefined>(
    toEditTask?.deadline ? new Date(toEditTask.deadline) : undefined,
  );
  const { displayCreateTaskView, setDisplayCreateTaskView } = useContext(
    BoardDetailViewContext,
  );

  const items = [
    { label: "Wähle einen Nutzer", value: null },
    { label: "Keine Zuweisung", value: "niemand" },
    { label: userName, value: userName },
  ];

  const newTask: Task = {
    status: displayCreateTaskView.column,
    title: taskTitle,
    description: taskDescription ?? "",
    responsibility: taskResponsibility ?? "",
    deadline: date ?? undefined,
  };

  function addNewTask() {
    if (newTask.title === "") {
      toast.add({
        type: "error",
        description: "Bitte füge einen Titel hinzu.",
      });
      return;
    }

    onAddTask(newTask);

    setTaskTitle("");
    setTaskDescription("");
    setTaskResponsibility("");
    setDate(undefined);
  }

  function updateTask() {
    if (newTask.title === "") {
      toast.add({
        type: "error",
        description: "Bitte füge einen Titel hinzu.",
      });
      return;
    }

    if (!toEditTask) return;

    const updatedTask = { ...newTask, taskId: toEditTask.taskId };

    onUpdateTask(updatedTask);

    setTaskTitle("");
    setTaskDescription("");
    setTaskResponsibility("");
    setDate(undefined);
  }

  return (
    <div className="bg-background/70 absolute z-1 h-screen top-0 w-full flex flex-col justify-center">
      <div className="border border-border bg-background p-4  flex flex-col gap-6 w-full max-w-120 mx-auto sm:rounded-xl ">
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => {
              setDisplayCreateTaskView({ isVisible: false, column: "" });
              if (toEditTask) {
                setToEditTask(undefined);
              }
            }}
          >
            <X className="size-5" />
          </Button>
        </div>
        <div>
          <h2 className="font-semibold text-lg text-center mb-2">
            {toEditTask ? "Task bearbeiten" : "Neue Task erstellen"}
          </h2>
          <p className="text-center text-muted-foreground text-xs">
            {toEditTask
              ? "Bearbeite die ausgewählte Aufgabe"
              : "Erstelle eine neue Aufgabe für diese Spalte."}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="task-title">Task-Titel</FieldLabel>
            <Input
              id="task-title"
              placeholder="Task-Titel"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              autoFocus
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="task-description">Beschreibung</FieldLabel>
            <Textarea
              id="task-description"
              placeholder="Was soll erledigt werden?"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="task-description">Zugewiesen an</FieldLabel>
            <Select
              items={items}
              defaultValue={taskResponsibility ? taskResponsibility : items[0]}
              onValueChange={(e) => setTaskResponsibility(e)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {items.map((item) =>
                    item.value === "Dein Name" ? (
                      ""
                    ) : (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ),
                  )}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="task-responsibility">Deadline</FieldLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant={"outline"}
                    data-empty={!date}
                    className="w-53 justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                  >
                    {date ? (
                      format(date, "dd.MM.yyyy")
                    ) : (
                      <span>Pick a date</span>
                    )}
                    <ChevronDownIcon data-icon="inline-end" />
                  </Button>
                }
              />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  defaultMonth={date}
                />
              </PopoverContent>
            </Popover>
          </Field>
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:justify-end">
          <Button
            size="lg"
            variant="primary"
            className="text-sm font-medium sm:w-32"
            onClick={() => {
              setDisplayCreateTaskView({ isVisible: false, column: "" });
              if (toEditTask) {
                setToEditTask(undefined);
              }
            }}
          >
            Abbrechen
          </Button>
          <Button
            variant="outline"
            className="text-sm py-5 sm:w-32"
            onClick={() => (toEditTask ? updateTask() : addNewTask())}
          >
            Erstellen
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CreateTaskView;

/* const findDuplicate: boolean = prevState.tasks.some(
        (task) => task.title === action.value.title,
      );

      if (findDuplicate) {
        toast.add({
          type: "error",
          description:
            "Die Task " + action.value.title + " wurde bereits hinzugefügt.",
        });
        updatedState = prevState;
        break;
      } */
