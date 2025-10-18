import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./login/AdminLogin";
import AdminDashboard from "./admin/Dashboard";
import InstructorLogin from "./login/InstructorLogin";
import InstructorDashboard from "./instructor/Dashboard";
import StudentLogin from "./login/StudentLogin";
import StudentDashboard from "./student/Dashboard";
import Home from "./admin/Home";
import Instructor from "./admin/Instructor";
import Student from "./admin/Student";
import AddInstructor from "./admin/AddInstructorForm";
import EditInstructor from "./admin/EditInstructor"; // 👈 add this

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/login" />} />

        {/* 🧑‍💼 Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard/*" element={<AdminDashboard />}>
          <Route index element={<Home />} />
          <Route path="instructor" element={<Instructor />} />
          <Route path="instructor/add" element={<AddInstructor />} /> {/* 👈 Add route */}
          <Route path="instructor/edit/:id" element={<EditInstructor />} /> {/* 👈 Edit route */}
          <Route path="student" element={<Student />} />
        </Route>

        {/* 👨‍🏫 Instructor */}
        <Route path="/instructor/login" element={<InstructorLogin />} />
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />

        {/* 🎓 Student */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />

        <Route path="*" element={<Navigate to="/admin/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
