import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddInstructorForm.css"; // reuse same styling

export default function EditInstructor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    idNumber: "",
    lastName: "",
    firstName: "",
    middleName: "",
    age: "",
    address: "",
    department: "",
  });

  useEffect(() => {
    const storedInstructors =
      JSON.parse(localStorage.getItem("instructors")) || [];
    const found = storedInstructors.find((i) => i.id === Number(id));

    if (found) {
      setFormData(found);
    } else {
      alert("Instructor not found!");
      navigate("/admin/dashboard/instructor");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedInstructors =
      JSON.parse(localStorage.getItem("instructors")) || [];

    const updated = storedInstructors.map((i) =>
      i.id === Number(id) ? { ...i, ...formData } : i
    );

    localStorage.setItem("instructors", JSON.stringify(updated));
    alert("Instructor updated successfully!");
    navigate("/admin/dashboard/instructor");
  };

  const handleCancel = () => {
    navigate("/admin/dashboard/instructor");
  };

  return (
    <div className="add-instructor-container">
      <div className="form-card">
        <h2>Edit Instructor</h2>
        <form onSubmit={handleSubmit} className="instructor-form">
          <label>Department:</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="BSIT">BSIT</option>
            <option value="BSOA">BSOA</option>
            <option value="BSCRIM">BSCRIM</option>
            <option value="COED">COED</option>
          </select>

          <label>ID Number:</label>
          <input
            type="text"
            name="idNumber"
            value={formData.idNumber}
            onChange={handleChange}
            required
          />

          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <label>Middle Name:</label>
          <input
            type="text"
            name="middleName"
            value={formData.middleName}
            onChange={handleChange}
          />

          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <label>Address:</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <div className="form-buttons">
            <button type="submit" className="save-btn">
              Save Changes
            </button>
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
