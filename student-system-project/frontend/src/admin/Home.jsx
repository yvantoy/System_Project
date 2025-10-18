import React, { useState } from "react";
import "./Home.css";

export default function Home() {
  // Sample data (you can replace these with API values later)
  const totalInstructors = 8;
  const totalStudents = 32;
  const totalSubject = 10;

  // Announcement states
  const [announcements, setAnnouncements] = useState([]);
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Add announcement handler
  const handleAddAnnouncement = () => {
    if (newAnnouncement.trim() === "") return;

    const newPost = {
      id: Date.now(),
      message: newAnnouncement,
      date: new Date().toLocaleString(),
    };

    setAnnouncements([newPost, ...announcements]);
    setNewAnnouncement("");
    setShowForm(false);
  };

  return (
    <div className="home-container">
      <h2 className="home-title">Admin Dashboard</h2>

      {/* Dashboard cards */}
      <div className="card-container">
        <div className="dashboard-card">
          <h2>Total Subject</h2>
          <p className="count">{totalSubject}</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Instructors</h2>
          <p className="count">{totalInstructors}</p>
        </div>

        <div className="dashboard-card">
          <h2>Total Students</h2>
          <p className="count">{totalStudents}</p>
        </div>
      </div>

      {/* Announcement Section */}
      <div className="announcement-section">
        <div className="announcement-header">
          <h2 className="h2-announcement">📢 Announcements</h2>
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close" : "Add Announcement"}
          </button>
        </div>

        {showForm && (
          <div className="announcement-form">
            <textarea
              placeholder="Write your announcement..."
              value={newAnnouncement}
              onChange={(e) => setNewAnnouncement(e.target.value)}
            />
            <div className="form-actions">
              <button onClick={handleAddAnnouncement}>Post</button>
              <button className="cancel-btn" onClick={() => setShowForm(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Announcement list */}
        <div className="announcement-list">
          {announcements.length === 0 ? (
            <p>No announcements yet.</p>
          ) : (
            announcements.map((a) => (
              <div key={a.id} className="announcement-card">
                <p>{a.message}</p>
                <span className="date">{a.date}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
