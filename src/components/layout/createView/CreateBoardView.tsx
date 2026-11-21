import { X } from "lucide-react";
import { Button } from "../../ui/button";
import { useFormInput } from "@/hooks/useFormInput";
import { useState } from "react";
import type { BoardsManagementAction } from "@/hooks/boardsManagementReducer";
import { Input } from "@/components/ui/input";
import type { BoardItem } from "@/types/BoardItem";
import { insertBoard } from "@/lib/api";

type CreateBoardViewProps = {
  setBoards: React.Dispatch<BoardsManagementAction>;
  setDisplayCreateBoardView: React.Dispatch<React.SetStateAction<boolean>>;
};

function CreateBoardView({
  setBoards,
  setDisplayCreateBoardView,
}: CreateBoardViewProps) {
  const [displayInputLabel, setDisplayInputLabel] = useState<boolean>(true);

  const inputProps = useFormInput("");

  async function addNewBoard() {
    if (inputProps.value === "") {
      inputProps.handleInputError("", "Bitte füge einen Board-Titel hinzu!");
      return;
    }

    const newBoard: BoardItem = {
      boardId: "",
      title: inputProps.value,
      created_at: new Date().toISOString(),
      tasks: [],
    };

    const boardToInsert = await insertBoard(newBoard);

    if (boardToInsert) {
      setBoards({ type: "ADD_BOARD", value: boardToInsert });
      inputProps.setInputValue("");
      setDisplayCreateBoardView(false);
    }
  }

  return (
    <div className=" bg-secondary/70 absolute z-1 h-screen top-0 w-full flex flex-col justify-center">
      <div className="border border-border bg-secondary p-4  flex flex-col gap-6 w-full max-w-120 mx-auto sm:rounded-xl ">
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
        <div className="relative">
          <Input
            id="board-name"
            value={inputProps.value}
            onChange={inputProps.handleChangeEvent}
            onFocus={() => setDisplayInputLabel(false)}
            onBlur={() => {
              if (inputProps.value === "") {
                setDisplayInputLabel(true);
              }
            }}
            className={`${inputProps.inputError && "bg-red-300 border-none"} py-5 text-sm`}
          />
          {inputProps.inputError ? (
            <span
              className={`${!displayInputLabel && "hidden"} text-red-700 text-xs absolute top-1/2 -translate-y-1/2 left-2`}
            >
              {inputProps.errorMessage}
            </span>
          ) : (
            <label
              htmlFor="board-name"
              className={`${!displayInputLabel && "hidden"} absolute top-1/2 -translate-y-1/2 left-2 text-xs`}
            >
              Board-Name
            </label>
          )}
        </div>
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
