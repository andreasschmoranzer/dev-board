import { fetchUserNameFromLocalStorage } from "@/lib/api";
import { useState } from "react";
import { UserNameContext } from "./UserNameContext";

export function UserNameProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState(fetchUserNameFromLocalStorage);

  return (
    <UserNameContext.Provider value={{ userName, setUserName }}>
      {children}
    </UserNameContext.Provider>
  );
}
