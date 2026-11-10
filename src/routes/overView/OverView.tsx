import CreateBoardView from "@/components/layout/createView/CreateBoardView";
import BoardCard from "./components/BoardCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useReducer, useState } from "react";
import { useBoardsManagementReducer } from "@/hooks/boardsManagementReducer";
import { fetchBoardsFromLocalStorage } from "@/lib/api";

function OverView() {
  const [boards, setBoards] = useReducer(
    useBoardsManagementReducer,
    [],
    fetchBoardsFromLocalStorage,
  );
  const [displayCreateBoardView, setDisplayCreateBoardView] =
    useState<boolean>(false);

  /* Hier evtl. die Funktionen um eine Board hinzuzufügen und zu löschen definieren und über Prop Drilling weitergeben. */

  return (
    <>
      {displayCreateBoardView && (
        //Hier könnte man auch mit der ShadCn Komponente Dialog arbeiten.
        <CreateBoardView
          setBoards={setBoards}
          setDisplayCreateBoardView={setDisplayCreateBoardView}
        />
      )}
      <div className="w-[90%] max-w-96 mx-auto mt-6 flex justify-between items-center sm:max-w-[unset]">
        <h1 className="font-bold text-xl ">Meine Boards</h1>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setDisplayCreateBoardView(true)}
        >
          <Plus />
          Neues Board
        </Button>
      </div>
      <div className="w-[90%] max-w-96 mx-auto mt-6 grid gap-4 sm:max-w-[unset] sm:grid-cols-2 lg:grid-cols-3">
        {boards.length === 0 ? (
          <em>Es wurden noch keine Boards angelegt ...</em>
        ) : (
          boards.map((board) => (
            <BoardCard key={board.id} board={board} setBoards={setBoards} />
          ))
        )}
      </div>
    </>
  );
}

export default OverView;
