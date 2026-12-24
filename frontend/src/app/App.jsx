import { Route, Routes } from "react-router-dom";
import Login from "../features/auth/pages/login";
import Footer from "../shared/Footer";
import Dashboard from "../features/dashboard/pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Contact from "../features/contact/pages/Contact";
import Discover from "../features/discover/pages/Discover";
import About from "../features/about/pages/About";
import JoinUs from "../features/auth/pages/JoinUs";
import { useEffect } from "react";
import authStore from "../features/auth/store/authStore";

function App() {
  const checkAuth = authStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/about" element={<About />} />

        {/* Protected routes */}

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* admin routes */}
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          {/* routes here */}
          </Route>
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
