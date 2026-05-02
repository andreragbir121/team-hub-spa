import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div>
      <h2>Something went wrong</h2>
      <pre>{error?.statusText || error?.message}</pre>
      <Link to="/">Go Home</Link>
    </div>
  );
}