import { useState } from "react";

export function useInputHandler(initialValue: string) {
  const [inputValue, setInputValue] = useState<string>(initialValue);
  const [inputError, setInputError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function inputValidation(input: string) {
    if (input === "") {
      setInputError(true);
    }
  }

  return {
    inputError,
    errorMessage,
  };
}
