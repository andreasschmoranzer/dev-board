import CreateBoardView from "@/components/layout/createView/CreateBoardView";
import BoardCard from "./components/BoardCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { useBoardsManagementReducer } from "@/hooks/boardsManagementReducer";
import { deleteBoardFromSupabase, fetchBoardsFromSupabase } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import type { BoardItem } from "@/types/BoardItem";

function OverView() {
  const [boards, setBoards] = useReducer(useBoardsManagementReducer, []);
  const [displayCreateBoardView, setDisplayCreateBoardView] =
    useState<boolean>(false);

  /* Hier evtl. die Funktionen um eine Board hinzuzufügen und zu löschen definieren und über Prop Drilling weitergeben. */

  async function fetchBoards() {
    const boards = await fetchBoardsFromSupabase();

    boards.sort(
      (boardA, boardB) =>
        Date.parse(boardB.created_at ?? "") -
        Date.parse(boardA.created_at ?? ""),
    );
    setBoards({ type: "SET_BOARDS", value: boards });
  }

  useEffect(() => {
    fetchBoards();
  }, []);

  function handleDeleteBoard(board: BoardItem) {
    setBoards({ type: "REMOVE_BOARD", value: board });
  }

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
            <BoardCard
              key={board.boardId}
              board={board}
              onDeleteBoard={handleDeleteBoard}
            />
          ))
        )}
      </div>
    </>
  );
}

export default OverView;
