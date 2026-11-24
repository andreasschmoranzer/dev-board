import { Outlet } from "react-router-dom";
import Header from "./Header";
import { Toaster } from "../ui/toast";
import ToggleLightAndDarkMode from "./ToggleLightAndDarkMode";
import { useEffect, useState } from "react";

function Layout() {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <>
      <Header isDark={isDark} />
      <main>
        <ToggleLightAndDarkMode checked={isDark} onCheckedChange={setIsDark} />
        <Outlet context={{ isDark }} />
        <Toaster />
      </main>
    </>
  );
}

export default Layout;
