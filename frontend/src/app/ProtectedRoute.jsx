import { Navigate, Outlet } from "react-router-dom";
import authStore from "../features/auth/store/authStore";

const ProtectedRoute = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  if (checkingAuth) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;