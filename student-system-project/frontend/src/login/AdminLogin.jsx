import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "123") {
      navigate("/admin/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div style={styles.container}>
      {/* ✅ Accessing image from public folder */}
      <img src="/tmclogo.png" alt="Logo" style={styles.img} />

      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.h2}>Admin Login</h2>
        <label style={styles.label}>Username</label>
        <input
          type="text"
          placeholder="Username"
          style={styles.input}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          style={styles.button(hover)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: "100vw",
    height: "100vh",
    background: "#f5f5f5",
  },
  img: {
    width: "50px",
    height: "50px",
    marginBottom: "20px",
    objectFit: "contain",
  },
  form: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    width: "300px",
  },
  input: {
    margin: "10px 0",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: (hover) => ({
    background: hover ? "red" : "#ff5e00ff",
    color: "white",
    border: "none",
    padding: "10px",
    alignSelf: "flex-end",
    width: "50%",
    borderRadius: "20px",
    cursor: "pointer",
    transition: "background 0.3s ease",
  }),
  h2: {
    color: "black",
    textAlign: "center",
  },
  label: {
    color: "black",
  },
};
