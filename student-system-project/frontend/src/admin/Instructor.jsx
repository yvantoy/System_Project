import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Instructor.css";

export default function Instructor() {
  const [instructors, setInstructors] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedInstructors =
      JSON.parse(localStorage.getItem("instructors")) || [];
    setInstructors(storedInstructors);
  }, []);

  const handleAddInstructor = () => {
    navigate("/admin/dashboard/instructor/add");
  };

  const handleEdit = (id) => {
    navigate(`/admin/dashboard/instructor/edit/${id}`);
  };

  const handleDelete = (id) => {
    const updated = instructors.filter((i) => i.id !== id);
    setInstructors(updated);
    localStorage.setItem("instructors", JSON.stringify(updated));
  };

  // 🔍 Filtered instructors based on dropdown + search
  const filteredInstructors = instructors.filter((instructor) => {
    const matchesDepartment =
      departmentFilter === "All" ||
      instructor.department === departmentFilter;

    const matchesSearch =
      instructor.idNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.middleName.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesDepartment && matchesSearch;
  });

  return (
    <div className="instructor-container">
      <div className="header">
        <h2>Instructor List</h2>
        <button className="add-btn" onClick={handleAddInstructor}>
          + Add Instructor
        </button>
      </div>

      {/* 🔽 Filter and Search Controls */}
      <div className="filter-bar">
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="department-dropdown"
        >
          <option value="All">All Departments</option>
          <option value="BSIT">BSIT</option>
          <option value="BSOA">BSOA</option>
          <option value="BSCRIM">BSCRIM</option>
          <option value="COED">COED</option>
        </select>

        <input
          type="text"
          placeholder="Search by ID, name, or username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* 🧑‍🏫 Table */}
      {filteredInstructors.length === 0 ? (
        <p className="empty-message">No instructors found.</p>
      ) : (
        <table className="instructor-table">
          <thead>
            <tr>
              <th>ID Number</th>
              <th>Name</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInstructors.map((instructor) => (
              <tr key={instructor.id}>
                <td>{instructor.idNumber}</td>
                <td>
                  {instructor.lastName}, {instructor.firstName}{" "}
                  {instructor.middleName}
                </td>
                <td>{instructor.department}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(instructor.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(instructor.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
