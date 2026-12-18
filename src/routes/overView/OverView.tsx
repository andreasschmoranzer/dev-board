import CreateBoardView from "@/routes/overView/components/CreateBoardView";
import BoardCard from "./components/BoardCard";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { useBoardsManagementReducer } from "@/hooks/boardsManagementReducer";
import {
  deleteBoardFromSupabase,
  fetchBoardsFromSupabase,
  insertBoard,
} from "@/lib/api";
import type { BoardItem } from "@/types/BoardItem";
import { toast } from "@/components/ui/toast";
import { Skeleton } from "@/components/ui/skeleton";

function OverView() {
  const [boards, setBoards] = useReducer(useBoardsManagementReducer, undefined);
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

  function loadingSkeleton() {
    return <Skeleton className="w-full h-30 bg-background rounded-xl" />;
  }

  async function handleAddBoard(board: BoardItem) {
    const boardToInsert = await insertBoard(board);

    if (boardToInsert) {
      setBoards({ type: "ADD_BOARD", value: boardToInsert });
      setDisplayCreateBoardView(false);
    }
  }

  async function handleDeleteBoard(board: BoardItem) {
    const boardToDelete = await deleteBoardFromSupabase(board.boardId);

    if (boardToDelete) {
      setBoards({ type: "REMOVE_BOARD", value: board });
      toast.add({
        type: "error",
        description: "Das Board " + board.title + " wurde gelöscht",
        priority: "high",
      });
    }
  }

  return (
    <>
      {displayCreateBoardView && (
        //Hier könnte man auch mit der ShadCn Komponente Dialog arbeiten.
        <CreateBoardView
          setDisplayCreateBoardView={setDisplayCreateBoardView}
          onAddBoard={handleAddBoard}
        />
      )}
      <div className="w-[90%] max-w-96 mx-auto mt-10 flex justify-between items-center sm:max-w-[unset]">
        <h1 className="font-bold text-xl ">Meine Boards</h1>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setDisplayCreateBoardView(true)}
        >
          <CirclePlus />
          Neues Board
        </Button>
      </div>
      <div className="w-[90%] max-w-96 mx-auto mt-10 grid gap-4 sm:max-w-[unset] sm:grid-cols-2 sm:mt-6 lg:grid-cols-3">
        {!boards ? (
          loadingSkeleton()
        ) : boards.length === 0 ? (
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
