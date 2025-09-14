import React from "react";
import { useNavigate } from "react-router-dom";
import suranaLogo from "../../img_files/Surana.png"; // ✅ adjust relative path if needed

const DashboardChecker = () => {
  const navigate = useNavigate();
  const checker = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!checker) {
    return <div style={styles.error}>Please log in to see your dashboard.</div>;
  }

  const handleScanQR = () => navigate("/ticket-scan");
  const handleBookings = () => navigate("/admin-bookings");
  const handleExitScan = () => navigate("/exit-scanner");
  const handleExitDetails = () => navigate("/exit-parking-details");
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
          <h1 style={styles.pageTitle}>
            SURANA COLLEGE ADMINISTRATORS AND STUDENTS PARKING SLOT BOOKING PAGE
          </h1>
        </div>

        <h2 style={styles.heading}>
          🎉 Welcome, {checker.name || "Ticket Checker"}!
        </h2>
        <p style={styles.subText}>
          <strong>Role:</strong> Ticket Checker
        </p>
        <div style={{ height: "12px" }} />
        <p style={styles.subText}>
          <strong>Organization:</strong> Surana College
        </p>
      </div>

      {/* Dashboard Buttons */}
      <div style={styles.buttonContainer}>
        <button onClick={handleScanQR} style={styles.navButton}>
          📷 Scan QR
        </button>
        <button onClick={handleBookings} style={styles.navButton}>
          📌 Booking Details
        </button>
        <button onClick={handleExitScan} style={styles.qrButton}>
          🚗 Exit Scanner
        </button>
        <button onClick={handleExitDetails} style={styles.qrButton}>
          📜 Exit Parking Details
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
    marginBottom: "2rem",
    textAlign: "center",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px", // space between logo and title
    marginBottom: "20px",
  },
  logo: {
    width: "70px",
    height: "70px",
  },
  pageTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#023e8a",
    textTransform: "uppercase",
    maxWidth: "800px",
    lineHeight: "1.3",
  },
  heading: {
    fontSize: "26px",
    color: "#fff",
    backgroundColor: "#0077b6",
    padding: "12px 24px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
  },
  subText: {
    marginTop: "8px",
    fontSize: "16px",
    color: "#333",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: "6px 12px",
    borderRadius: "8px",
    display: "inline-block",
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

export default DashboardChecker;
