import { Dot, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useOutletContext } from "react-router-dom";
import type { BoardItem } from "@/types/BoardItem";

type BoardCardProps = {
  board: BoardItem;
  onDeleteBoard: (board: BoardItem) => void;
};

function BoardCard({ board, onDeleteBoard }: BoardCardProps) {
  const { isDark } = useOutletContext<{ isDark: boolean }>();

  return (
    <Link to={`/devboards/boards/${board.boardId}`}>
      <section
        className={`${isDark && "border-primary/30"} group bg-background flex justify-between border rounded-lg p-8 hover:cursor-pointer hover:shadow-[0_25px_50px_-12px_color-mix(in_oklab,var(--primary)_30%,transparent)] transition-all duration-300 ease-in-out`}
      >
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
