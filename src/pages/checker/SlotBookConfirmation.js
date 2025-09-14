// src/pages/checker/SlotBookConfirmation.js

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import emailjs from "emailjs-com";

const TOTAL_SLOTS = 100;

const SlotBookConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingFromLocation = location.state?.bookingData;

  const [booking, setBooking] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [message, setMessage] = useState("");
  const [availableSlots, setAvailableSlots] = useState(TOTAL_SLOTS);
  const [bookingCost, setBookingCost] = useState(0);

  const updateAvailableSlots = (date) => {
    const allBookings = JSON.parse(localStorage.getItem("adminBookings")) || [];
    const bookedCount = allBookings.filter(
      (b) => b.date === date && b.status !== "Exited"
    ).length;
    setAvailableSlots(TOTAL_SLOTS - bookedCount);
  };

  useEffect(() => {
    if (!bookingFromLocation) {
      setMessage("No booking data found");
      return;
    }

    const now = new Date();
    const formattedDate = now.toISOString().split("T")[0];
    const formattedTime = now.toTimeString().split(":").slice(0, 2).join(":");

    const bookingData = {
      ...bookingFromLocation,
      date: bookingFromLocation.date || formattedDate,
      time: bookingFromLocation.time || formattedTime,
      hours: bookingFromLocation.hours || "1",
    };

    setBooking(bookingData);
    updateAvailableSlots(bookingData.date);

    const rate = bookingData.vehicleType === "2-wheeler" ? 20 : 40;
    const cost = rate * parseInt(bookingData.hours);
    setBookingCost(cost);
  }, [bookingFromLocation]);

  // 🔄 Auto-refresh availability if ExitScanner updates storage
  useEffect(() => {
    const handleStorageChange = () => {
      if (booking?.date) updateAvailableSlots(booking.date);
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [booking]);

  // ✅ Also auto-refresh every 5s (in case same tab)
  useEffect(() => {
    const interval = setInterval(() => {
      if (booking?.date) updateAvailableSlots(booking.date);
    }, 5000);
    return () => clearInterval(interval);
  }, [booking]);

  const handleSlotSelection = (slot) => {
    setSelectedSlot(slot);
    setMessage(`Selected slot: ${slot}`);
  };

  // ✅ Generate PDF with QR Code
  const generatePDF = async (bookingDetails) => {
    const doc = new jsPDF();
    const qrDataUrl = await QRCode.toDataURL(JSON.stringify(bookingDetails));

    doc.setFontSize(18);
    doc.text("Parking Booking Confirmation", 20, 20);

    doc.setFontSize(12);
    doc.text(`Name: ${bookingDetails.name}`, 20, 40);
    doc.text(`Vehicle No: ${bookingDetails.vehicleNumber}`, 20, 50);
    doc.text(`Type: ${bookingDetails.vehicleType}`, 20, 60);
    doc.text(`Date: ${bookingDetails.date}`, 20, 70);
    doc.text(`Start Time: ${bookingDetails.time}`, 20, 80);
    doc.text(`Slot: ${bookingDetails.slot}`, 20, 90);
    doc.text(`Hours: ${bookingDetails.hours}`, 20, 100);
    doc.text(`Cost: ₹${bookingDetails.cost}`, 20, 110);

    doc.addImage(qrDataUrl, "PNG", 150, 40, 40, 40);

    return doc.output("blob");
  };

  // ✅ Send Email with EmailJS
  const sendEmail = async (bookingDetails, pdfBlob) => {
    const formData = new FormData();
    formData.append("to_name", bookingDetails.name);
    formData.append("to_email", bookingDetails.email);
    formData.append(
      "message",
      "Here is your parking booking confirmation with QR code."
    );
    formData.append(
      "attachment",
      new File([pdfBlob], "BookingConfirmation.pdf", {
        type: "application/pdf",
      })
    );

    try {
      await emailjs.sendForm(
        "your_service_id",
        "your_template_id",
        formData,
        "your_user_id"
      );
      setMessage("📧 Confirmation email sent successfully!");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setMessage(" Booking saved ");
    }
  };

  const handleConfirmBooking = async () => {
    if (!selectedSlot) {
      setMessage("❌ Please select a slot.");
      return;
    }

    const newBooking = {
      ...booking,
      slot: selectedSlot,
      cost: bookingCost,
      id: Date.now(),
      status: "Active",
    };

    const prevBookings =
      JSON.parse(localStorage.getItem("adminBookings")) || [];
    localStorage.setItem(
      "adminBookings",
      JSON.stringify([...prevBookings, newBooking])
    );

    const userBookings = JSON.parse(localStorage.getItem("userBookings")) || [];
    localStorage.setItem(
      "userBookings",
      JSON.stringify([...userBookings, newBooking])
    );

    setMessage("✅ Parking slot booked successfully!");
    updateAvailableSlots(newBooking.date);

    const pdfBlob = await generatePDF(newBooking);
    await sendEmail(newBooking, pdfBlob);
  };

  const renderSlots = () => {
    const booked = JSON.parse(localStorage.getItem("adminBookings")) || [];
    const bookedSlots = booked
      .filter((b) => b.date === booking?.date && b.status !== "Exited")
      .map((b) => b.slot);

    return Array.from({ length: TOTAL_SLOTS }, (_, i) => {
      const slotNum = (i + 1).toString();
      const isBooked = bookedSlots.includes(slotNum);

      return (
        <button
          key={slotNum}
          onClick={() => handleSlotSelection(slotNum)}
          disabled={isBooked}
          style={{
            padding: "10px",
            backgroundColor: isBooked
              ? "#bbb"
              : selectedSlot === slotNum
              ? "#4CAF50"
              : "#e0f7fa",
            border: "1px solid #888",
            cursor: isBooked ? "not-allowed" : "pointer",
            fontWeight: "bold",
            borderRadius: "6px",
          }}
        >
          {slotNum}
        </button>
      );
    });
  };

  if (!booking) {
    return (
      <div style={{ padding: "20px", color: "red" }}>No booking data found.</div>
    );
  }

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(to right, #f8ffae, #43c6ac)",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          backgroundColor: "#ffffffcc",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#00796b" }}>
          🚗 Slot Booking Confirmation
        </h2>

        <div
          style={{
            marginBottom: "20px",
            lineHeight: "1.8",
            fontSize: "16px",
          }}
        >
          <p>
            <strong>Name:</strong> {booking.name}
          </p>
          <p>
            <strong>Vehicle No:</strong> {booking.vehicleNumber}
          </p>
          <p>
            <strong>Type:</strong> {booking.vehicleType}
          </p>
          <p>
            <strong>Date:</strong> {booking.date}
          </p>
          <p>
            <strong>Start Time:</strong> {booking.time}
          </p>
          <p>
            <strong>Available Slots:</strong> {availableSlots}/{TOTAL_SLOTS}
          </p>
        </div>

        <h3 style={{ marginBottom: "10px", color: "#004d40" }}>Select a Slot:</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: "10px",
            maxWidth: "100%",
            marginBottom: "20px",
          }}
        >
          {renderSlots()}
        </div>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={handleConfirmBooking}
            style={{
              padding: "12px 30px",
              backgroundColor: "#388e3c",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              marginBottom: "10px",
            }}
          >
            ✅ Confirm Booking
          </button>

          {message && (
            <p
              style={{
                marginTop: "15px",
                color:
                  message.includes("✅") || message.includes("📧")
                    ? "green"
                    : "red",
              }}
            >
              {message}
            </p>
          )}

          <br />

          <button
            onClick={() => navigate("/dashboard-checker")}
            style={{
              marginTop: "20px",
              padding: "10px 25px",
              backgroundColor: "#c62828",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            🔙 Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default SlotBookConfirmation;
