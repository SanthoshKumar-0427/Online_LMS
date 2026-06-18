import Quiz from "./pages/Quiz";
import MyCourses from "./pages/MyCourses";
import ProtectedRoute from "./components/ProtectedRoute";
import AddCourse from "./pages/AddCourse";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CourseDetails from "./pages/CourseDetails";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Course from "./pages/Course";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/mycourses" element={<MyCourses />} />
        <Route path="/add-course" element={<AddCourse />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
       <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;