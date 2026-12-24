import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 pt-20 text-center text-slate-100">
      <p className="text-6xl font-black text-indigo-500">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page took a wrong turn.</h1>
      <p className="mt-2 text-slate-400">
        The page you're looking for doesn't exist — or moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-indigo-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-indigo-600"
      >
        Back home
      </Link>
    </main>
  );
};

export default NotFound;
