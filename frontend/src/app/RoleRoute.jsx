import { Navigate, Outlet } from "react-router-dom";
import authStore from "../features/auth/store/authStore";

const RoleRoute = ({ allowedRoles }) => {
  const user = authStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
};
export default RoleRoute;
