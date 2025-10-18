import React, { useState } from "react";
import "./Topbar.css";

export default function Topbar({ onToggleSidebar, onLogout }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="topbar">
      <button className="menu-btn" onClick={onToggleSidebar}>☰</button>

      <h2 className="h2-admin">Admin</h2>


      <div className="topbar-right">
        <div className="user-logo" onClick={() => setOpen(!open)}>
          <img src="https://via.placeholder.com/40" alt="user" />
        </div>
        {open && (
          <div className="user-dropdown">
            <div className="cover-photo"></div>
            <div className="profile-section">
              <img src="https://via.placeholder.com/60" alt="profile" className="profile-pic" />
              <p>John Doe</p>
            </div>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        )}
      </div>
    </div>
  );
}
