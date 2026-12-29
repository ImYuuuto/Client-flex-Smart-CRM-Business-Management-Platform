import { Link } from "react-router-dom";
import authStore from "../features/auth/store/authStore";

const NotFound = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-6 text-center">
      <h1 className="text-9xl font-bold text-sky-400">404</h1>

      <h2 className="mt-4 text-3xl font-bold text-slate-900">Page not found</h2>

      <p className="mt-3 text-slate-500">
        The page you are looking for does not exist.
      </p>

      {!checkingAuth && (
        <Link
          to={user ? "/dashboard" : "/"}
          className="mt-8 rounded-lg bg-slate-950 px-6 py-3 font-medium text-white transition-colors hover:bg-slate-800"
        >
          {user ? "Back to Dashboard" : "Back to Home"}
        </Link>
      )}
    </div>
  );
};

export default NotFound;
