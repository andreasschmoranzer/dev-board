import { UserNameContext } from "@/context/UserNameContext";
import { LayoutDashboard, UserRoundCog } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";

function Header({ isDark }: { isDark: boolean }) {
  const { userName } = useContext(UserNameContext);

  return (
    <header
      className={`${
        isDark ? "border-b-[0.5px] border-accent-foreground/10" : "shadow-2xl"
      } bg-background
        
      `}
    >
      <div className=" w-[90%] max-w-96 mx-auto flex justify-between items-center h-16 sm:max-w-[unset]">
        <Link to={"/dev-board/"} className="flex gap-2 items-center ">
          <LayoutDashboard className="text-primary size-5 lg:size-7" />
          <h1 className="font-bold text-lg text-foreground ">Kanban-Board</h1>
        </Link>
        <Link to={"profile"} className="group flex gap-2 items-center">
          <UserRoundCog className="text-primary size-5 group-hover:text-primary" />
          <p className="text-sm font-medium group-hover:text-primary ">
            {userName}
          </p>
        </Link>
      </div>
    </header>
  );
}

export default Header;
