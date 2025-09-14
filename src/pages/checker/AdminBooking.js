// src/pages/checker/AdminBooking.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import QRCode from "qrcode";

const AdminBooking = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    const storedBookings =
      JSON.parse(localStorage.getItem("adminBookings")) || [];
    setBookings(storedBookings);
  }, []);

  // Download PDF for a single row with QR code
  const downloadRowPDF = async (booking) => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Parking Booking Details", 14, 15);

    autoTable(doc, {
      head: [["Field", "Value"]],
      body: [
        ["User Name", booking.name],
        ["Email", booking.email],
        ["Vehicle Number", booking.vehicleNumber],
        ["Vehicle Type", booking.vehicleType],
        ["Date", booking.date],
        ["Start Time", booking.startTime || booking.time || "-"],
        ["Slot", booking.slot],
        ["Initial Cost/hr", `₹${booking.cost}`],
      ],
      startY: 20,
    });

    const qrData = JSON.stringify({
      name: booking.name,
      email: booking.email,
      slot: booking.slot,
      startTime: booking.startTime || booking.time,
      date: booking.date,
      vehicleNumber: booking.vehicleNumber,
      vehicleType: booking.vehicleType,
      costPerHour: booking.cost,
    });

    const qrCodeDataURL = await QRCode.toDataURL(qrData);
    doc.addImage(qrCodeDataURL, "PNG", 150, 20, 40, 40);

    doc.save(`${booking.name}_booking.pdf`);
  };

  // Delete booking
  const deleteBooking = (index) => {
    const updatedBookings = bookings.filter((_, i) => i !== index);
    setBookings(updatedBookings);
    localStorage.setItem("adminBookings", JSON.stringify(updatedBookings));
  };

  // Filter bookings by date
  const filteredBookings = selectedDate
    ? bookings.filter((b) => b.date === selectedDate)
    : bookings;

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        padding: "20px",
        backgroundColor: "#eef2f7",
        minHeight: "100vh",
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "linear-gradient(90deg, #e01313ff, #d61010ff)",
          color: "white",
          padding: "8px 14px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          marginBottom: "15px",
        }}
      >
        ← Back
      </button>

      <h2 style={{ color: "#004085", marginBottom: "20px" }}>
        📌 Admin Booking Records
      </h2>

      {/* Date Filter */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "10px", fontWeight: "bold" }}>
          📅 Filter by Date:
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        {selectedDate && (
          <button
            onClick={() => setSelectedDate("")}
            style={{
              marginLeft: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              background: "#6c757d",
              color: "white",
              cursor: "pointer",
            }}
          >
            Clear
          </button>
        )}
      </div>

      {filteredBookings.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              borderCollapse: "separate",
              borderSpacing: "0",
              width: "100%",
              backgroundColor: "white",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#0056b3", color: "white" }}>
                <th style={{ padding: "14px" }}>👤 User Name</th>
                <th style={{ padding: "14px" }}>📧 Email</th>
                <th style={{ padding: "14px" }}>🚗 Vehicle Number</th>
                <th style={{ padding: "14px" }}>🚙 Vehicle Type</th>
                <th style={{ padding: "14px" }}>📅 Date</th>
                <th style={{ padding: "14px" }}>⏰ Start Time</th>
                <th style={{ padding: "14px" }}>📍 Slot</th>
                <th style={{ padding: "14px" }}>💰 Cost/hr</th>
                <th style={{ padding: "14px", textAlign: "center" }}>⬇ PDF</th>
                <th style={{ padding: "14px", textAlign: "center" }}>🗑 Delete</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((b, i) => (
                <tr
                  key={i}
                  style={{
                    backgroundColor: i % 2 === 0 ? "#f9fcff" : "white",
                  }}
                >
                  <td style={{ padding: "12px" }}>{b.name}</td>
                  <td style={{ padding: "12px" }}>{b.email}</td>
                  <td style={{ padding: "12px" }}>{b.vehicleNumber}</td>
                  <td style={{ padding: "12px" }}>{b.vehicleType}</td>
                  <td style={{ padding: "12px" }}>{b.date}</td>
                  <td style={{ padding: "12px" }}>
                    {b.startTime || b.time || "-"}
                  </td>
                  <td style={{ padding: "12px" }}>{b.slot}</td>
                  <td
                    style={{
                      padding: "12px",
                      color: "#28a745",
                      fontWeight: "bold",
                    }}
                  >
                    ₹{b.cost}
                  </td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => downloadRowPDF(b)}
                      style={{
                        background: "linear-gradient(90deg, #007bff, #0056b3)",
                        color: "white",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      ⬇ PDF
                    </button>
                  </td>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => deleteBooking(i)}
                      style={{
                        background: "linear-gradient(90deg, #dc3545, #a71d2a)",
                        color: "white",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p style={{ color: "#6c757d" }}>No bookings found for this date.</p>
      )}
    </div>
  );
};

export default AdminBooking;
