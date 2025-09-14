import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import suranaLogo from "../img_files/Surana.png"; // ✅ adjust path if needed

function Login() {
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const roleKey = role === "admin" ? "checkers" : "users";
    const storedUsers = JSON.parse(localStorage.getItem(roleKey)) || [];

    const match = storedUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (match) {
      localStorage.setItem("loggedInUser", JSON.stringify({ ...match, role }));
      navigate(role === "user" ? "/dashboard-user" : "/dashboard-checker");
    } else {
      alert("Invalid credentials or role mismatch");
    }
  };

  return (
    <div style={styles.container}>
      {/* ✅ Logo and Header */}
      <div style={styles.header}>
        <img src={suranaLogo} alt="Surana College Logo" style={styles.logo} />
        <div>
          <h1 style={styles.collegeName}>Surana College MCA Department</h1>
        </div>
      </div>

      {/* Login Card */}
      <div style={styles.card}>
        <h2 style={styles.title}>Smart Parking Login</h2>
        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.radioGroup}>
            <label>
              <input
                type="radio"
                value="user"
                checked={role === "user"}
                onChange={() => setRole("user")}
              />{" "}
              User
            </label>
            <label>
              <input
                type="radio"
                value="admin"
                checked={role === "admin"}
                onChange={() => setRole("admin")}
              />{" "}
              Admin
            </label>
          </div>

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>

        <div style={{ marginTop: "15px", textAlign: "center" }}>
          <p>
            New User? <Link to="/register-user">Click here to Register</Link>
          </p>
          <p>
            New Admin? <Link to="/register-checker">Click here to Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#e0eafc",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "30px",
    textAlign: "center",
    flexDirection: "column",
  },
  logo: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
  },
  collegeName: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "bold",
    color: "#023e8a",
  },
  projectText: {
    margin: 0,
    fontSize: "16px",
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    marginBottom: "15px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    backgroundColor: "#4b6cb7",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  radioGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    fontSize: "16px",
  },
};

export default Login;
