import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserNameContext } from "@/context/UserNameContext";
import { useFormInput } from "@/hooks/useFormInput";
import { saveUserNameToLocalStorage } from "@/lib/api";
import { useContext } from "react";

function ProfileView() {
  const { setUserName } = useContext(UserNameContext);

  const inputProps = useFormInput("");

  function updateUserName() {
    const updatedUserName: string = inputProps.value;

    if (updatedUserName === "") {
      alert("Bitte füge einen Benutzernamen hinzu!");
      return;
    }

    setUserName(updatedUserName);
    saveUserNameToLocalStorage(updatedUserName);
  }

  return (
    <div>
      <div className="w-[90%] max-w-96 mx-auto mt-6">
        <h1 className="text-2xl font-bold">Profil</h1>
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Benutzername ändern</CardTitle>
            <CardDescription>
              Ändere deinen Anzeigenamen für das Kanban-Board.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Label>Gib deinen Benutzernamen ein:</Label>
              <Input
                value={inputProps.value}
                onChange={inputProps.handleChangeEvent}
                placeholder="Dein Name"
                autoFocus
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" onClick={updateUserName}>
              Speichern
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default ProfileView;
