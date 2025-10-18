import React, { useState } from "react";
import Topbar from "../instructor/components/Topbar";
import Sidebar from "../instructor/components/Sidebar";
import Home from "./Home";
import "../instructor/Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/instructor/login"); // ✅ redirect to login page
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
          <Home />
        </div>
      </div>
    </div>
  );
}


/*import React, { useState } from "react";
import Topbar from "../admin/components/Topbar";
import Sidebar from "../admin/components/Sidebar";
import Home from "./Home";
import "../instructor/Dashboard.css";

export default function Dashboard({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard">
      
      <Sidebar isOpen={sidebarOpen} />
      
      <div className={`main-content ${!sidebarOpen ? "collapsed" : ""}`}>
        <Topbar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onLogout={onLogout}
        />
        <div className="page-content">
          <Home />
        </div>
      </div>
    </div>
  );
}*/
