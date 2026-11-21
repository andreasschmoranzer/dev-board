import { Dot, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { BoardItem } from "@/types/BoardItem";
import { deleteBoardFromSupabase } from "@/lib/api";
import { toast } from "@/components/ui/toast";

type BoardCardProps = {
  board: BoardItem;
  onDeleteBoard: (board: BoardItem) => void;
};

function BoardCard({ board, onDeleteBoard }: BoardCardProps) {
  async function deleteBoard(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();

    const boardToDelete = await deleteBoardFromSupabase(board.boardId);

    if (boardToDelete) {
      onDeleteBoard(board);
      toast.add({
        type: "error",
        description: "Das Board " + board.title + " wurde gelöscht",
        priority: "high",
      });
    } else {
      console.error("Error deleting board:", board);
    }
  }

  return (
    <Link to={`/devboards/boards/${board.boardId}`}>
      <section className="group flex justify-between border border-chart-5 rounded-lg p-8 hover:cursor-pointer hover:shadow-lg transition-all">
        <div>
          <h3 className="font-bold text-lg group-hover:underline group-hover:underline-offset-1">
            {board.title}
          </h3>
          <div className="flex items-center text-chart-2 text-sm">
            <p>3 Spalten</p>
            <Dot />
            <p>{board.tasks.length} Tasks</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon-lg"
          className="p-5"
          onClick={(e) => deleteBoard(e)}
        >
          <Trash />
        </Button>
      </section>
    </Link>
  );
}

export default BoardCard;
