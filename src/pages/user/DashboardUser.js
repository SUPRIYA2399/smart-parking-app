import React from "react";
import { useNavigate } from "react-router-dom";
import suranaLogo from "../../img_files/Surana.png"; // ✅ adjust relative path if needed

const DashboardUser = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <div style={styles.error}>Please log in to see your dashboard.</div>;
  }

  const handleMyParkings = () => navigate("/my-parkings");
  const handleMyQRCode = () => navigate("/my-qr");
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        {/* ✅ Logo + Title Row */}
        <div style={styles.titleRow}>
          <img
            src={suranaLogo}
            alt="Surana College Logo"
            style={styles.logo}
          />
          <h1 style={styles.pageTitle}>SURANA COLLEGE PARKING SYSTEM</h1>
        </div>

        <h2 style={styles.heading}>🎉 Welcome, {user.name}!</h2>
      </div>

      {/* Dashboard Buttons */}
      <div style={styles.buttonContainer}>
        <button onClick={handleMyParkings} style={styles.navButton}>
          🚗 My Parkings
        </button>
        <button onClick={handleMyQRCode} style={styles.qrButton}>
          📷 My QR Code
        </button>
        <button onClick={handleLogout} style={styles.logoutButton}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #83a4d4, #b6fbff)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "3rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    marginBottom: "3rem",
    textAlign: "center",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "20px",
  },
  logo: {
    width: "70px",
    height: "70px",
  },
  pageTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#023e8a",
    textTransform: "uppercase",
    lineHeight: "1.2",
  },
  heading: {
    fontSize: "26px",
    color: "#fff",
    backgroundColor: "#0077b6",
    padding: "12px 24px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "100%",
    maxWidth: "300px",
  },
  navButton: {
    backgroundColor: "#023e8a",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
  },
  qrButton: {
    backgroundColor: "#ff9f1c",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: "#c40707ff",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    textAlign: "center",
  },
  error: {
    padding: "2rem",
    color: "red",
    fontSize: "20px",
    textAlign: "center",
  },
};

export default DashboardUser;
