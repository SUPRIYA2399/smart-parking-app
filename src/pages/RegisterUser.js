import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

const RegisterUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    vehicleNumber: "",
    vehicleType: "",
    organization: "",
    password: "",
    confirmPassword: "",
  });

  const [qrData, setQrData] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const isValidPassword = (password) => {
    const pattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return pattern.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const {
      name,
      email,
      phone,
      gender,
      vehicleNumber,
      vehicleType,
      organization,
      password,
      confirmPassword,
    } = formData;

    if (
      !name ||
      !email ||
      !phone ||
      !gender ||
      !vehicleNumber ||
      !vehicleType ||
      !organization ||
      !password ||
      !confirmPassword
    ) {
      setError("All fields are required.");
      return;
    }

    const vehiclePattern = /^[A-Z]{2} \d{2} [A-Z]{2} \d{4}$/;
    if (!vehiclePattern.test(vehicleNumber)) {
      setError("Vehicle number must be in format: MP 09 AB 1234");
      return;
    }

    if (!isValidPassword(password)) {
      setError(
        "Password must be at least 8 characters, include one uppercase letter, one number, and one special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some((u) => u.email === email);

    if (emailExists) {
      setError("Email already registered.");
      return;
    }

    const newUser = { ...formData };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    const qrString = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nGender: ${gender}\nVehicle Number: ${vehicleNumber}\nVehicle Type: ${vehicleType}\nOrganization: ${organization}`;
    setQrData(qrString);

    alert("Registered successfully! Please log in.");
    navigate("/login");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h2 style={styles.title}>🚗 User Registration</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} style={styles.input} />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} style={styles.input} />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={styles.input} />
          <select name="gender" value={formData.gender} onChange={handleChange} style={styles.input}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input type="text" name="vehicleNumber" placeholder="Vehicle Number (e.g., MP09AB1234)" value={formData.vehicleNumber} onChange={handleChange} style={styles.input} />
          <select name="vehicleType" value={formData.vehicleType} onChange={handleChange} style={styles.input}>
            <option value="">Select Vehicle Type</option>
            <option value="2-wheeler">2-wheeler</option>
            <option value="4-wheeler">4-wheeler</option>
          </select>
          <input type="text" name="organization" placeholder="Organization (e.g., Surana College)" value={formData.organization} onChange={handleChange} style={styles.input} />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} style={styles.input} />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} style={styles.input} />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>Register</button>

          {/* ✅ New "Already registered" link */}
          <p style={styles.loginLink}>
            Already registered?{" "}
            <Link to="/login" style={{ color: "#007BFF", textDecoration: "underline", fontWeight: "bold" }}>
              Go Back to Login
            </Link>
          </p>
        </form>

        {qrData && (
          <div style={styles.qrContainer}>
            <h3>Your QR Code</h3>
            <QRCodeCanvas value={qrData} size={200} />
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    background: "linear-gradient(to right, #4facfe, #00f2fe)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  container: {
    maxWidth: "500px",
    width: "100%",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
    fontSize: "26px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px",
    fontSize: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    outline: "none",
  },
  button: {
    padding: "14px",
    fontSize: "16px",
    background: "linear-gradient(to right, #36d1dc, #5b86e5)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
  loginLink: {
    textAlign: "center",
    marginTop: "10px",
    fontSize: "14px",
  },
  qrContainer: {
    marginTop: "30px",
    textAlign: "center",
  },
};

export default RegisterUser;
