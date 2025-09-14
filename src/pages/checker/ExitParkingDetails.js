import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ExitParkingDetails() {
  const [records, setRecords] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("exitRecords") || "[]");
    setRecords(saved);
  }, []);

  const clearRecords = () => {
    localStorage.removeItem("exitRecords");
    setRecords([]);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", position: "relative" }}>
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          background: "#e74c3c",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          padding: "8px 14px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "bold",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.1)"
        }}
      >
        ⬅ Back
      </button>

      <h2 style={{ color: "#2c3e50", textAlign: "center" }}>📜 Exit Parking Details</h2>

      {records.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>No exit records found.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
              background: "#fff",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <thead style={{ background: "#0056b3", color: "white" }}>
              <tr>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Vehicle Number</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Entry</th>
                <th style={thStyle}>Exit</th>
                <th style={thStyle}>Duration</th>
                <th style={thStyle}>Cost</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={tdStyle}>{rec.name}</td>
                  <td style={tdStyle}>{rec.vehicleNumber}</td>
                  <td style={tdStyle}>{rec.vehicleType}</td>
                  <td style={tdStyle}>
                    {rec.entryDate} {rec.entryTime}
                  </td>
                  <td style={tdStyle}>{rec.exitDateTime}</td>
                  <td style={tdStyle}>{rec.duration}</td>
                  <td style={tdStyle}>₹{rec.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {records.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={clearRecords}
            style={{
              padding: "10px 20px",
              background: "#e74c3c",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            🗑 Clear All Records
          </button>
        </div>
      )}
    </div>
  );
}

const thStyle = { padding: "10px", textAlign: "left" };
const tdStyle = { padding: "10px", textAlign: "left", color: "#333" };
