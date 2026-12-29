import { Navigate, Outlet } from "react-router-dom";
import AuthStatus from "./AuthStatus";
import authStore from "../features/auth/store/authStore";

const ProtectedRoute = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  const authError = authStore((state) => state.authError);

  if (checkingAuth || authError) return <AuthStatus />;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
