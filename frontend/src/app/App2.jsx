import { Route, Routes } from "react-router-dom";
import Tasks from "../features/tasks/pages/Tasks";

const App2 = () => {
  return (
    <div>
        <Routes>
            <Route path="/test" element={<Tasks/>}/>
        </Routes>
    </div>
  );
};

export default App2;
