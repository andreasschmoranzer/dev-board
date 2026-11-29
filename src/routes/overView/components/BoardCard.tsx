import { Dot, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { BoardItem } from "@/types/BoardItem";

type BoardCardProps = {
  board: BoardItem;
  onDeleteBoard: (board: BoardItem) => void;
};

function BoardCard({ board, onDeleteBoard }: BoardCardProps) {
  return (
    <Link to={`/devboards/boards/${board.boardId}`}>
      <section className="group flex justify-between items-center bg-background border rounded-xl px-6 h-30 text-card-foreground hover:cursor-pointer hover:shadow-lg transition-all">
        <div>
          <h3 className="mb-1 font-bold text-lg group-hover:underline group-hover:underline-offset-1">
            {board.title}
          </h3>
          <div className="flex items-center text-chart-2 text-sm">
            <p className="text-primary font-semibold">3 Spalten</p>
            <Dot className="text-primary" />
            <p className="text-primary font-semibold">
              {board.tasks.length} Tasks
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="icon-lg"
          className="p-5"
          onClick={(e) => {
            e.preventDefault();
            onDeleteBoard(board);
          }}
        >
          <Trash />
        </Button>
      </section>
    </Link>
  );
}

export default BoardCard;
