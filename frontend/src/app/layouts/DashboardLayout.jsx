import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import authStore from "../../features/auth/store/authStore";
import { notify } from "../../utils/notifications";
import { getSessionGeneration } from "../../utils/sessionGeneration";

import Footer from "../../shared/Footer";
import Sidebar from "../../shared/Sidebar";
import Breadcrumb from "../../shared/Breadcrumb";

const DashboardLayout = () => {
  const user = authStore((state) => state.user);
  const logout = authStore((state) => state.logout);
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      const result = await logout();
      if (!result) return;

      const generation = getSessionGeneration();
      const { default: clearSession } = await import("../../utils/clearSession");
      if (generation !== getSessionGeneration()) return;
      clearSession();
      notify.success("Logged out successfully");

      navigate("/login", { replace: true });
    } catch {
      setLogoutError("Unable to log out right now. Please retry.");
    }
  };

  return (
    <div className="flex min-h-screen bg-stone-50">
      <Sidebar user={user} onLogout={handleLogout} />

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 p-3 sm:p-6 lg:p-8">
          <Breadcrumb />
          {logoutError && (
            <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {logoutError} <button type="button" onClick={handleLogout} className="font-semibold underline">Retry</button>
            </p>
          )}
          {user?.is_demo && (
            <div className="mb-5 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
              This shared demo is read-only. <Link to="/contact" className="font-semibold underline">Contact the project owner</Link> if you need help, or log out and register your own fictional company to make changes.
            </div>
          )}
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
