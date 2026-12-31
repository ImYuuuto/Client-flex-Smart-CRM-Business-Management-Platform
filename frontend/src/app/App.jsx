import { Suspense, useEffect } from "react";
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

import DashboardSkeleton from "../features/dashboard/components/DashboardSkeleton";
import { dashboardRoutes } from "./dashboardRoutes";

function App() {
  const isAdmin = authStore((state) => state.user?.role === "admin");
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
          {dashboardRoutes.map(({ path, Component, roles }) => {
            const page = (
              <Route key={path} path={path} element={
                <Suspense fallback={<DashboardSkeleton isAdmin={isAdmin} showHeader />}>
                  <Component />
                </Suspense>
              } />
            );

            return roles ? (
              <Route key={path} element={<RoleRoute allowedRoles={roles} />}>
                {page}
              </Route>
            ) : page;
          })}
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
