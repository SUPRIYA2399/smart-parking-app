// src/pages/user/MyParkings.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyParkings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  // ✅ Get current logged-in user
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("userBookings")) || [];

    // ✅ Filter bookings only for current user (by email)
    const myBookings = storedBookings.filter(
      (b) => b.email === currentUser?.email
    );

    setBookings(myBookings);
  }, [currentUser]);

  // 🗑️ Delete booking
  const handleDelete = (id) => {
    const updatedBookings = bookings.filter((b) => b.id !== id);

    // update localStorage (user bookings)
    const allUserBookings = JSON.parse(localStorage.getItem("userBookings")) || [];
    const updatedAll = allUserBookings.filter((b) => b.id !== id);
    localStorage.setItem("userBookings", JSON.stringify(updatedAll));

    // update admin bookings also
    const adminBookings = JSON.parse(localStorage.getItem("adminBookings")) || [];
    const updatedAdmin = adminBookings.filter((b) => b.id !== id);
    localStorage.setItem("adminBookings", JSON.stringify(updatedAdmin));

    setBookings(updatedBookings);
  };

  if (bookings.length === 0) {
    return (
      <div style={{ padding: "30px", textAlign: "center", color: "#c62828" }}>
        ❌ No bookings found.
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        minHeight: "100vh",
      }}
    >
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          backgroundColor: "#a40b05",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "15px",
          fontWeight: "bold",
        }}
      >
        ⬅ Back
      </button>

      <div
        style={{
          maxWidth: "950px",
          margin: "auto",
          backgroundColor: "#ffffffee",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#1565c0" }}>📋 My Parkings</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#1565c0", color: "white" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Vehicle No</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Type</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Date</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Time</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Slot</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Hours</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Cost</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={b.id || index} style={{ textAlign: "center" }}>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.name || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.vehicleNumber || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.vehicleType || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.date || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.startTime || b.time || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.slot || "-"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {b.hours || 0}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  ₹{b.cost || 0}
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #ddd",
                    color: b.status === "Active" ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {b.status || "Pending"}
                </td>
                <td style={{ padding: "8px", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => handleDelete(b.id || index)}
                    style={{
                      backgroundColor: "#e53935",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    ❌ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyParkings;
