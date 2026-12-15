import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { BoardsManagementAction } from "@/hooks/boardsManagementReducer";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { useOutletContext } from "react-router-dom";

type CreateBoardViewProps = {
  setBoards: React.Dispatch<BoardsManagementAction>;
  setDisplayCreateBoardView: React.Dispatch<React.SetStateAction<boolean>>;
};

function CreateBoardView({
  setBoards,
  setDisplayCreateBoardView,
}: CreateBoardViewProps) {
  const [boardTitle, setBoardTitle] = useState<string>("");
  const [invalidInput, setInvalidInput] = useState<boolean>(false);
  const { isDark } = useOutletContext<{ isDark: boolean }>();

  function addNewBoard() {
    if (boardTitle === "") {
      toast.add({
        type: "error",
        description: "Bitte füge einen Titel hinzu.",
      });
      setInvalidInput(true);
      return;
    }

    setBoards({
      type: "ADD_BOARD",
      value: { id: self.crypto.randomUUID(), title: boardTitle, tasks: [] },
    });

    setBoardTitle("");

    setDisplayCreateBoardView(false);
  }

  return (
    <div className=" bg-background absolute z-1 h-screen top-0 w-full flex flex-col lg:justify-center lg:bg-background/80">
      <div
        className={`bg-background p-4  flex flex-col gap-6 w-full max-w-120 mx-auto my-2 overflow-auto sm:rounded-xl lg:border ${isDark && "lg:border-primary/30"}`}
      >
        <div className="text-right">
          <Button
            variant="ghost"
            onClick={() => setDisplayCreateBoardView(false)}
          >
            <X className="size-5" />
          </Button>
        </div>
        <div>
          <h2 className="font-semibold text-lg text-center mb-2">
            Neues Board erstellen
          </h2>
          <p className="text-center text-muted-foreground text-xs">
            Gib dem Board einen Namen. Es werden automatisch drei Spalten
            angelegt (ToDo, In Progress, Done).
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="input-required">
            Board Name
            <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            className={`${invalidInput && "border-destructive ring-2 ring-destructive/10"} py-5 text-sm`}
            id="input-required"
            placeholder="Board Name ist erforderlich"
            value={boardTitle}
            onChange={(e) => {
              setBoardTitle(e.target.value);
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
        <div className="flex flex-col gap-1 sm:flex-row sm:justify-end">
          <Button
            size="lg"
            variant="primary"
            className="text-sm font-medium sm:w-32"
            onClick={() => setDisplayCreateBoardView(false)}
          >
            Abbrechen
          </Button>
          <Button
            variant="outline"
            className="text-sm py-5 sm:w-32"
            onClick={addNewBoard}
          >
            Erstellen
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CreateBoardView;
