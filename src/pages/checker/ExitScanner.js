import React, { useState } from "react";
import { useZxing } from "react-zxing";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";

export default function ExitScanner() {
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [duration, setDuration] = useState(null);
  const [cost, setCost] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isScanning, setIsScanning] = useState(true);

  const formatDateTime = (dateObj) => {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");
    const hours = String(dateObj.getHours()).padStart(2, "0");
    const minutes = String(dateObj.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  const handleScan = (data) => {
    try {
      const parsedData = JSON.parse(data);

      // 🔍 Find matching booking from storage
      const adminBookings = JSON.parse(localStorage.getItem("adminBookings")) || [];
      const userBookings = JSON.parse(localStorage.getItem("userBookings")) || [];

      const activeBooking = adminBookings.find(
        (b) => b.vehicleNumber === parsedData.vehicleNumber && b.status === "Active"
      );

      if (!activeBooking) {
        setErrorMessage("⚠ No active booking found for this vehicle.");
        setIsScanning(false);
        return;
      }

      const entryDateTime = new Date(`${activeBooking.date}T${activeBooking.time}:00`);
      const exitDateTime = new Date();

      const diffMs = exitDateTime - entryDateTime;
      const diffHours = Math.max(0, diffMs / (1000 * 60 * 60));
      const hours = Math.floor(diffHours);
      const minutes = Math.floor((diffHours - hours) * 60);

      setDuration({ hours, minutes, exitTime: exitDateTime });

      const ratePerHour =
        activeBooking.vehicleType.toLowerCase() === "2-wheeler" ? 20 : 40;
      const totalCost = Math.ceil(diffHours) * ratePerHour;

      setCost(totalCost);
      setBooking(activeBooking);
      setIsScanning(false);

      // ✅ Mark booking as exited
      const updatedAdmin = adminBookings.map((b) =>
        b.id === activeBooking.id ? { ...b, status: "Exited" } : b
      );
      localStorage.setItem("adminBookings", JSON.stringify(updatedAdmin));

      const updatedUser = userBookings.map((b) =>
        b.id === activeBooking.id ? { ...b, status: "Exited" } : b
      );
      localStorage.setItem("userBookings", JSON.stringify(updatedUser));

      // ✅ Save exit record
      const exitRecord = {
        name: activeBooking.name,
        vehicleNumber: activeBooking.vehicleNumber,
        vehicleType: activeBooking.vehicleType,
        slot: activeBooking.slot,
        entryDate: activeBooking.date,
        entryTime: activeBooking.time,
        exitDateTime: formatDateTime(exitDateTime),
        duration: `${hours}h ${String(minutes).padStart(2, "0")}m`,
        cost: totalCost,
      };
      const existingRecords = JSON.parse(localStorage.getItem("exitRecords") || "[]");
      existingRecords.push(exitRecord);
      localStorage.setItem("exitRecords", JSON.stringify(existingRecords));

      // ✅ Free the slot
      releaseSlot(activeBooking.slot);

      // ✅ Generate PDF receipt
      generateReceipt(activeBooking, totalCost, exitDateTime, hours, minutes);
    } catch (error) {
      setErrorMessage("❌ Invalid QR data");
    }
  };

  const { ref } = useZxing({
    onDecodeResult(result) {
      if (isScanning) {
        handleScan(result.getText());
      }
    },
    onError(err) {
      if (isScanning) {
        setErrorMessage(err.message || "Camera error");
      }
    },
    constraints: { video: { facingMode: "environment" } },
  });

  // ✅ Function to release slot after exit
  const releaseSlot = (slotNumber) => {
    let slots = JSON.parse(localStorage.getItem("slots") || "[]");
    slots = slots.map((s) =>
      s.slotNumber === slotNumber ? { ...s, isBooked: false } : s
    );
    localStorage.setItem("slots", JSON.stringify(slots));
  };

  const generateReceipt = (data, totalCost, exitTime, hours, minutes) => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Parking Exit Receipt", 20, 20);
    doc.setFontSize(12);
    doc.text(`Name: ${data.name}`, 20, 40);
    doc.text(`Vehicle: ${data.vehicleNumber}`, 20, 50);
    doc.text(`Type: ${data.vehicleType}`, 20, 60);
    doc.text(`Slot: ${data.slot}`, 20, 70);
    doc.text(`Entry: ${data.date} ${data.time}`, 20, 80);
    doc.text(`Exit: ${formatDateTime(exitTime)}`, 20, 90);
    doc.text(`Duration: ${hours}h ${String(minutes).padStart(2, "0")}m`, 20, 100);
    doc.text(`Total Cost: ₹${totalCost}`, 20, 110);
    doc.save(`receipt-${data.vehicleNumber}.pdf`);
  };

  const clearData = () => {
    setBooking(null);
    setCost(null);
    setDuration(null);
    setErrorMessage("");
    setIsScanning(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #74ebd5 0%, #9face6 100%)",
      }}
    >
      <h2 style={{ color: "#2c3e50" }}>🚗 Exit Scanner</h2>

      {errorMessage && <p style={{ color: "red", fontWeight: "bold" }}>{errorMessage}</p>}

      {isScanning && (
        <video
          ref={ref}
          style={{
            width: "320px",
            height: "320px",
            border: "3px solid #3498db",
            borderRadius: "12px",
            margin: "20px auto",
            display: "block",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
          }}
        />
      )}

      {booking && duration && (
        <div
          style={{
            marginTop: "25px",
            padding: "20px",
            borderRadius: "12px",
            background: "#ffffff",
            boxShadow: "0px 6px 15px rgba(0,0,0,0.2)",
            width: "360px",
            marginInline: "auto",
            textAlign: "left",
          }}
        >
          <h3 style={{ marginBottom: "15px", color: "#34495e" }}>Scan Details</h3>
          <p><strong>Name:</strong> {booking.name}</p>
          <p><strong>Vehicle Number:</strong> {booking.vehicleNumber}</p>
          <p><strong>Vehicle Type:</strong> {booking.vehicleType}</p>
          <p><strong>Slot:</strong> {booking.slot}</p>
          <p><strong>Entry:</strong> {booking.date} {booking.time}</p>
          <p><strong>Exit:</strong> {formatDateTime(duration.exitTime)}</p>
          <p><strong>Duration:</strong> {duration.hours}h {String(duration.minutes).padStart(2, "0")}m</p>
          <p style={{ fontSize: "16px", fontWeight: "bold", color: "#27ae60" }}>
            Total Cost: ₹{cost}
          </p>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
            <button onClick={clearData} style={{ padding: "10px 20px", background: "#3498db", color: "#fff", border: "none", borderRadius: "6px" }}>
              🔄 Scan Again
            </button>
            <button onClick={() => navigate(-1)} style={{ padding: "10px 20px", background: "#e74c3c", color: "#fff", border: "none", borderRadius: "6px" }}>
              ⬅ Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
