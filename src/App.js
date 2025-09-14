import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";

import Login from './pages/Login';
import RegisterChecker from "./pages/RegisterChecker";
import RegisterUser from "./pages/RegisterUser";
import DashboardUser from "./pages/user/DashboardUser";
import DashboardChecker from "./pages/checker/DashboardChecker";
import TicketScanner from "./pages/checker/TicketScanner";
import SlotBookConfirmation from "./pages/checker/SlotBookConfirmation";
import AdminBooking from "./pages/checker/AdminBooking";
import MyParkings from "./pages/user/MyParkings";
import ExitScanner from "./pages/checker/ExitScanner";
import ExitParkingDetails from "./pages/checker/ExitParkingDetails";
import MyQRCode from "./pages/user/MyQRCode";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} /> {/* Login page */}
        <Route path="/login" element={<Login />} />
        <Route path="/register-checker" element={<RegisterChecker />} />
        <Route path="/register-user" element={<RegisterUser />} />
        <Route path="/dashboard-user" element={<DashboardUser />} />
        <Route path="/dashboard-checker" element={<DashboardChecker />} />
        <Route path="/ticket-scan" element={<TicketScanner />} />
        <Route path="/admin-slot-book" element={<SlotBookConfirmation />} />
        <Route path="/admin-bookings" element={<AdminBooking />} />
        <Route path="/my-parkings" element={<MyParkings />} />
        <Route path="/exit-scanner" element={<ExitScanner />} />
        <Route path="/exit-parking-details" element={<ExitParkingDetails />} />
        <Route path="/my-qr" element={<MyQRCode />} />
      </Routes>
    </Router>
  );
}

export default App;
