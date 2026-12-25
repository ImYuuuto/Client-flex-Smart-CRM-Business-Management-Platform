import { Navigate, Outlet } from "react-router-dom";
import authStore from "../features/auth/store/authStore";

const ProtectedRoute = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sky-400" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
