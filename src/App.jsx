import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Courses from "./Pages/Courses";
import Tasks from "./Pages/Tasks";
import Information from "./Pages/Information";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/information" element={<Information />} />
      </Routes>
    </Router>
  );
};
export default App;
