import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate } from "react-router-dom";

const MyQRCode = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    return <div style={styles.error}>Please log in to view your QR code.</div>;
  }

  // ✅ Fetch user-specific bookings (filter by email/phone to avoid mixing with others)
  const allBookings = JSON.parse(localStorage.getItem("userBookings")) || [];
  const bookings = allBookings.filter(
    (b) => b.email === user.email || b.phone === user.phone
  );

  // ✅ Get latest booking
  const latestBooking = bookings.length > 0 ? bookings[bookings.length - 1] : {};

  // ✅ Merge booking + user details
  const qrData = JSON.stringify({
    name: user.name,
    email: user.email,
    phone: user.phone,
    organization: user.organization || "Surana College",
    vehicleNumber: latestBooking.vehicleNumber || user.vehicleNumber || "N/A",
    vehicleType: latestBooking.vehicleType || user.vehicleType || "N/A",
    slot: latestBooking.slot || "N/A",
    date: latestBooking.date || "N/A",
    time: latestBooking.time || "N/A",
    hours: latestBooking.hours || "N/A",
    cost: latestBooking.cost || "N/A",
  });

  return (
    <div style={styles.container}>
      {/* Back Button */}
      <button style={styles.backButton} onClick={() => navigate(-1)}>
        ⬅ Back
      </button>

      <h2 style={styles.heading}>📷 Your QR Code</h2>

      {/* QR Code */}
      <div style={styles.qrBox}>
        <QRCodeCanvas value={qrData} size={200} />
      </div>

      {/* User + Booking Details */}
      <div style={styles.detailsBox}>
        <h3 style={styles.detailsHeading}>📄 Your Details</h3>
        <p><strong>👤 Name:</strong> {user.name}</p>
        <p><strong>📧 Email:</strong> {user.email}</p>
        <p><strong>📱 Phone:</strong> {user.phone}</p>
        <p><strong>🚘 Vehicle Number:</strong> {latestBooking.vehicleNumber || user.vehicleNumber || "N/A"}</p>
        <p><strong>🛵 Vehicle Type:</strong> {latestBooking.vehicleType || user.vehicleType || "N/A"}</p>
        <p><strong>🏫 Organization:</strong> {user.organization || "Surana College"}</p>

      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #83a4d4, #b6fbff)",
    padding: "2rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "20px",
    background: "#0077b6",
    color: "white",
    padding: "10px 20px",
    borderRadius: "8px",
  },
  qrBox: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
  detailsBox: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    width: "320px",
    textAlign: "left",
  },
  detailsHeading: {
    marginBottom: "10px",
    color: "#03045e",
  },
  backButton: {
    alignSelf: "flex-start",
    background: "#a40b05ff",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  error: {
    padding: "2rem",
    color: "red",
    fontSize: "20px",
    textAlign: "center",
  },
};

export default MyQRCode;
