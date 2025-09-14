// src/pages/checker/TicketScanner.js
import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';

const TicketScanner = () => {
  const [scannedUser, setScannedUser] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let scanner;

    const renderScanner = () => {
      scanner = new Html5QrcodeScanner('qr-reader', {
        fps: 10,
        qrbox: 250
      });

      scanner.render(
        (decodedText) => {
          try {
            const userData = JSON.parse(decodedText);
            if (
              userData.organization &&
              userData.organization.toLowerCase() === 'surana college'
            ) {
              setScannedUser(userData);
              setMessage('✅ Verified: User from Surana College');
              localStorage.setItem('scannedUser', JSON.stringify(userData));
            } else {
              setMessage('❌ Not from the organization. You can’t park in our parking slot.');
            }
            scanner.clear();
          } catch (err) {
            console.error('Invalid QR Code Format:', err);
            setMessage('❌ Invalid QR Code format. Please scan a valid user QR code.');
            scanner.clear();
          }
        },
        (error) => {
          console.warn('QR Scan Error:', error);
        }
      );
    };

    setTimeout(renderScanner, 100);

    return () => {
      if (scanner) {
        scanner.clear().catch((e) => console.error('Clear Scanner Error:', e));
      }
    };
  }, []);

  return (
    <div style={styles.wrapper}>
      {/* Back Button */}
      <button onClick={() => navigate('/dashboard-checker')} style={styles.backButton}>
        ⬅ Back
      </button>

      <div style={styles.card}>
        <h2 style={styles.heading}>🎫 Ticket Scanner</h2>

        <div id="qr-reader" style={styles.qrReader}></div>

        {message && (
          <p style={{
            fontWeight: 'bold',
            color: message.startsWith('✅') ? 'green' : 'red',
            marginTop: '10px'
          }}>{message}</p>
        )}

        {scannedUser && (
          <div style={styles.detailsBox}>
            <h3 style={{ marginBottom: 10 }}>User Details</h3>
            <p><strong>Name:</strong> {scannedUser.name}</p>
            <p><strong>Email:</strong> {scannedUser.email}</p>
            <p><strong>Vehicle Number:</strong> {scannedUser.vehicleNumber}</p>
            <p><strong>Vehicle Type:</strong> {scannedUser.vehicleType}</p>
            <button
              onClick={() => navigate('/admin-slot-book', { state: { bookingData: scannedUser } })}
              style={styles.bookButton}
            >
              📌 Book Parking Slot
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'linear-gradient(to right, #74ebd5, #ACB6E5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    padding: '8px 14px',
    backgroundColor: '#c40707ff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#ffffffee',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
    textAlign: 'center',
    width: '100%',
    maxWidth: '400px',
  },
  heading: {
    marginBottom: '20px',
    color: '#03045e',
  },
  qrReader: {
    width: '100%',
    minHeight: '250px',
  },
  detailsBox: {
    marginTop: 20,
    textAlign: 'left',
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
  },
  bookButton: {
    marginTop: 15,
    width: '100%',
    padding: '10px',
    backgroundColor: '#0077b6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default TicketScanner;
