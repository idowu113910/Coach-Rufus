import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p>Page not found.</p>
      <Link to="/" className="underline">
        Go home
      </Link>
    </div>
  );
};

export default NotFound;
