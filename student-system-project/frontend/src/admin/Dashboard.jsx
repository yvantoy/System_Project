import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import "../admin/Dashboard.css";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate(); // ✅ needed for redirection

  const handleLogout = () => {
    // Optional: clear local storage or session data
    localStorage.removeItem("adminToken");
    
    // ✅ Redirect back to login
    navigate("/admin/login");
  };

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} />

      <div className={`main-content ${!sidebarOpen ? "collapsed" : ""}`}>
        <Topbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onLogout={handleLogout}
        />

        <div className="page-content">
          {/* This renders Home, Instructor, or Student */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
