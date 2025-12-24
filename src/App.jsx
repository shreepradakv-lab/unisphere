import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import Attendance from "./pages/Attendance";
import Resources from "./pages/Resources";
import Assignments from "./pages/Assignments";
import Timetable from "./pages/Timetable";
import Announcements from "./pages/Announcements";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />
        <Route
          path="/subjects"
          element={
            <>
              <Navbar />
              <Subjects />
            </>
          }
        />
        <Route
          path="/attendance"
          element={
            <>
              <Navbar />
              <Attendance />
            </>
          }
        />
        <Route
          path="/resources"
          element={
            <>
              <Navbar />
              <Resources />
            </>
          }
        />
        <Route
          path="/assignments"
          element={
            <>
              <Navbar />
              <Assignments />
            </>
          }
        />
        <Route
          path="/timetable"
          element={
            <>
              <Navbar />
              <Timetable />
            </>
          }
        />
        <Route
          path="/announcements"
          element={
            <>
              <Navbar />
              <Announcements />
            </>
          }
        />
        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <Profile />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;