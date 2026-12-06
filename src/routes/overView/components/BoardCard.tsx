import { Dot, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useOutletContext } from "react-router-dom";
import type { BoardItem } from "@/types/BoardItem";
import { toast } from "@/components/ui/toast";
import type { BoardsManagementAction } from "@/hooks/boardsManagementReducer";

type BoardCardProps = {
  board: BoardItem;
  setBoards: React.ActionDispatch<[action: BoardsManagementAction]>;
};

function BoardCard({ board, setBoards }: BoardCardProps) {
  const { isDark } = useOutletContext<{ isDark: boolean }>();

  function deleteBoard(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setBoards({ type: "REMOVE_BOARD", value: board });
    toast.add({
      type: "error",
      description: "Das Board " + board.title + " wurde gelöscht",
      priority: "high",
    });
  }

  return (
    <Link to={`/devboards/boards/${board.id}`}>
      <section
        className={`${isDark && "border-primary/30"} group bg-background flex justify-between border rounded-lg p-8 hover:cursor-pointer hover:shadow-[0_25px_50px_-12px_color-mix(in_oklab,var(--primary)_30%,transparent)] transition-all duration-300 ease-in-out`}
      >
        <div>
          <h3 className="font-bold text-lg group-hover:underline group-hover:underline-offset-1">
            {board.title}
          </h3>
          <div className="flex items-center text-primary font-bold text-sm">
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
