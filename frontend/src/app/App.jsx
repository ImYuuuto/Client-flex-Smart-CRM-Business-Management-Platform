import { Route, Routes } from "react-router-dom";
import Login from "../features/auth/pages/login";
import Footer from "../shared/Footer";
import Dashboard from "../features/dashboard/pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />

        {/* PRotected routes */}

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
