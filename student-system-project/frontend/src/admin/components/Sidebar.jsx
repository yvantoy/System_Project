import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ isOpen }) {
  return (
    <div className={`sidebar ${!isOpen ? "closed" : ""}`}>
      <h2>Dashboard</h2>
      <ul>
        <li>
          <NavLink end to="/admin/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/dashboard/instructor" className={({ isActive }) => (isActive ? "active" : "")}>
            Instructor
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/dashboard/student" className={({ isActive }) => (isActive ? "active" : "")}>
            Student
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
