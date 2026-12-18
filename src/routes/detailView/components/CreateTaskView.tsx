import { ChevronDownIcon, X } from "lucide-react";
import { Button } from "../../../components/ui/button";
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
import type { InsertTask, UpdateTask } from "@/types/BoardItem";
import { BoardDetailViewContext } from "@/context/BoardDetailViewContext";
import { UserNameContext } from "@/context/UserNameContext";
import { toast } from "@/components/ui/toast";
import { useOutletContext } from "react-router-dom";

type CreateTaskViewProps = {
  boardId: string;
  onAddTask: (task: InsertTask) => void;
  onUpdateTask: (task: UpdateTask) => void;
};

function CreateTaskView({ onAddTask, onUpdateTask }: CreateTaskViewProps) {
  const { userName } = useContext(UserNameContext);
  const {
    toEditTask,
    setToEditTask,
    displayCreateTaskView,
    setDisplayCreateTaskView,
  } = useContext(BoardDetailViewContext);
  const [invalidInput, setInvalidInput] = useState<boolean>(false);
  const { isDark } = useOutletContext<{ isDark: boolean }>();

  const [taskTitle, setTaskTitle] = useState<string>(toEditTask?.title ?? "");
  const [taskDescription, setTaskDescription] = useState<string | null>(
    toEditTask?.description ?? "",
  );
  const [taskResponsibility, setTaskResponsibility] = useState<string | null>(
    toEditTask?.responsibility ?? "",
  );
  const [date, setDate] = useState<Date | null>(
    toEditTask?.deadline ? new Date(toEditTask.deadline) : null,
  );
  const [column, setColumn] = useState<string>(displayCreateTaskView.column);

  const items = [
    { label: "Wähle einen Nutzer", value: null },
    { label: "Keine Zuweisung", value: "niemand" },
    { label: userName, value: userName },
  ];

  const columns = [
    { label: "ToDo", value: "ToDo" },
    { label: "InProgress", value: "InProgress" },
    { label: "Done", value: "Done" },
  ];

  const newTask: InsertTask = {
    status: column,
    title: taskTitle,
    description: taskDescription ?? "",
    responsibility: taskResponsibility ?? "",
    deadline: date ? format(date, "yyyy-MM-dd") : null,
  };

  function addNewTask() {
    if (newTask.title === "") {
      toast.add({
        type: "error",
        description: "Bitte füge einen Titel hinzu.",
      });
      setInvalidInput(true);
      return;
    }

    onAddTask(newTask);

    setTaskTitle("");
    setTaskDescription("");
    setTaskResponsibility("");
    setDate(null);
  }

  function updateTask() {
    if (newTask.title === "") {
      toast.add({
        type: "error",
        description: "Bitte füge einen Titel hinzu.",
      });
      setInvalidInput(true);
      return;
    }

    if (!toEditTask) return;

    const updatedTask: UpdateTask = { ...newTask, taskId: toEditTask.taskId };

    onUpdateTask(updatedTask);

    setTaskTitle("");
    setTaskDescription("");
    setTaskResponsibility("");
    setDate(null);
  }

  return (
    <div className="bg-background absolute z-1 h-screen top-0 w-full flex flex-col lg:justify-center lg:bg-background/80">
      <div
        className={`bg-background p-4  flex flex-col gap-6 w-full max-w-120 mx-auto my-2 overflow-auto sm:rounded-xl lg:border ${isDark && "lg:border-primary/30"} `}
      >
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => {
              setDisplayCreateTaskView({ isVisible: false, column: "ToDo" });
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
            <FieldLabel htmlFor="input-required">
              Task-Titel
              <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              className={`${invalidInput && "border-destructive ring-2 ring-destructive/10"} py-5 text-sm`}
              id="input-required"
              placeholder="Task-Titel ist erforderlich"
              value={taskTitle}
              onChange={(e) => {
                setTaskTitle(e.target.value);
                if (e.target.value === "") {
                  setInvalidInput(true);
                } else {
                  setInvalidInput(false);
                }
              }}
              autoFocus
              required
            />
          </Field>
          {toEditTask && (
            <Field>
              <FieldLabel htmlFor="task-status">Status</FieldLabel>
              <Select
                items={columns}
                defaultValue={toEditTask.status}
                onValueChange={(value) =>
                  setColumn(value as "ToDo" | "InProgress" | "Done")
                }
              >
                <SelectTrigger className="w-full border py-5 border-primary ring-2 ring-primary/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup className="text-[max(16px,1em)]">
                    {columns.map((column) => (
                      <SelectItem key={column.value} value={column.value}>
                        {column.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          )}
          <Field>
            <FieldLabel htmlFor="task-description">Beschreibung</FieldLabel>
            <Textarea
              id="task-description"
              className="h-35 overflow-auto scrollbar-none"
              placeholder="Was soll erledigt werden?"
              value={taskDescription ?? ""}
              onChange={(e) => setTaskDescription(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="task-responsibility">Zugewiesen an</FieldLabel>
            <Select
              items={items}
              defaultValue={taskResponsibility ?? items[0].value}
              onValueChange={(e) => setTaskResponsibility(e)}
            >
              <SelectTrigger className="w-full border py-5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup className="text-[max(16px,1em)]">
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
            <FieldLabel htmlFor="task-deadline">Deadline</FieldLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant={"outline"}
                    data-empty={!date}
                    className="w-53 justify-between text-[max(16px,1em)] font-normal data-[empty=true]:text-muted-foreground rounded-md py-5 border border-input lg:text-xs"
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
                  selected={date ?? undefined}
                  onSelect={(selected) => setDate(selected ?? null)}
                  required={false}
                  defaultMonth={date ?? undefined}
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
              setDisplayCreateTaskView({ isVisible: false, column: "ToDo" });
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
