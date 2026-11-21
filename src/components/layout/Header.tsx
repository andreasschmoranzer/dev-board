import { UserNameContext } from "@/context/UserNameContext";
import { LayoutDashboard, UserRoundCog } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";

function Header() {
  const { userName } = useContext(UserNameContext);

  return (
    <header className="bg-background shadow-2xl">
      <div className=" w-[90%] max-w-96 mx-auto flex justify-between items-center h-14 sm:max-w-[unset]">
        <Link to={"boards"} className="flex gap-2 items-center ">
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
