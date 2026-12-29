import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router-dom";

// Authentication
import authStore from "../features/auth/store/authStore";
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";
import RoleRoute from "./RoleRoute";

// Layouts
import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import NotFound from "../shared/NotFound";

// Public pages
import Discover from "../features/discover/pages/Discover";
import About from "../features/about/pages/About";
import Contact from "../features/contact/pages/Contact";
import Privacy from "../features/privacy/pages/Privacy";
import Login from "../features/auth/pages/Login";
import JoinUs from "../features/auth/pages/JoinUs";

// Protected pages
import Tasks from "../features/tasks/pages/Tasks";
import Customers from "../features/customers/pages/Customers";
import CustomerDetails from "../features/customers/pages/CustomerDetails";
import Employees from "../features/employees/pages/Employees";
import Deals from "../features/deals/pages/Deals";
import Notes from "../features/notes/pages/Notes";
import Activities from "../features/activities/pages/Activities";

const Dashboard = lazy(() => import("../features/dashboard/pages/Dashboard"));

function App() {
  const checkAuth = authStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Discover />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Guest-only routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/join-us" element={<JoinUs />} />
        </Route>
      </Route>

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {/* Admin and employee routes */}
          <Route path="/dashboard" element={
            <Suspense fallback={<p role="status" className="text-sm text-slate-500">Loading dashboard...</p>}>
              <Dashboard />
            </Suspense>
          } />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id" element={<CustomerDetails />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/activities" element={<Activities />} />
          {/* Admin-only routes */}
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route path="/employees" element={<Employees />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
