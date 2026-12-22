import { Route, Routes } from "react-router-dom";
import Navbar from "../shared/layouts/Navbar";
import Login from "../features/auth/pages/login";
function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
