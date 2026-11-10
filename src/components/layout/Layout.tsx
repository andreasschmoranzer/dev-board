import { Outlet } from "react-router-dom";
import Header from "./Header";
import { Toaster } from "../ui/toast";

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
        <Toaster />
      </main>
    </>
  );
}

export default Layout;
