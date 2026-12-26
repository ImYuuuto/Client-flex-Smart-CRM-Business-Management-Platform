import { Outlet, useNavigate } from "react-router-dom";
import authStore from "../../features/auth/store/authStore";

import Footer from "../../shared/Footer";
import Sidebar from "../../shared/Sidebar";
import taskStore from "../../features/tasks/stores/taskStore";
import customerStore from "../../features/customers/stores/customerStore";
import employeeStore from "../../features/employees/stores/employeeStore";

const DashboardLayout = () => {
  const user = authStore((state) => state.user);
  const logout = authStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();

      taskStore.getState().clearTasks();
      customerStore.getState().clearCustomers();
      employeeStore.getState().clearEmployees();
      
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-stone-50">
      <Sidebar user={user} onLogout={handleLogout} />

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
