import { type ErrorResponse, useRouteError } from "react-router-dom";

function ErrorPage() {
  const error: ErrorResponse = useRouteError() as ErrorResponse;

  return (
    <div className="error">
      <h1>Hoppla!</h1>
      <p>Sorry, an unexpected error has occured.</p>
      <p>
        <i>{error.statusText}</i>
      </p>
    </div>
  );
}

export default ErrorPage;
