import { useState } from "react";

export function useFormInput(initialValue: string) {
  const [inputValue, setInputValue] = useState<string>(initialValue);
  const [inputError, setInputError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  function handleInputError(inputValue: string, errorText: string) {
    if (inputValue === "") {
      setInputError(true);
      setErrorMessage(errorText);
    } else {
      setInputError(false);
      setErrorMessage("");
    }
  }

  function handleChangeEvent(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setInputValue(event.target.value);
    handleInputError(event.target.value, "Bitte füge einen Board-Titel hinzu!");
  }

  return {
    value: inputValue,
    setInputValue,
    inputError,
    setInputError,
    handleInputError,
    errorMessage,
    handleChangeEvent,
  };
}
