import React, { useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

const QRScanner = ({ onScanSuccess }) => {
  const qrCodeRegionId = 'reader';
  const html5QrCodeRef = useRef(null);

  useEffect(() => {
    const html5QrCode = new Html5Qrcode(qrCodeRegionId);
    html5QrCodeRef.current = html5QrCode;

    Html5Qrcode.getCameras()
      .then((devices) => {
        if (devices && devices.length) {
          const cameraId = devices[0].id;
          html5QrCode
            .start(
              cameraId,
              {
                fps: 10,
                qrbox: { width: 250, height: 250 }
              },
              (decodedText, decodedResult) => {
                console.log("✅ QR Code Scanned:", decodedText);
                try {
                  const parsed = JSON.parse(decodedText);
                  onScanSuccess(parsed);
                  html5QrCode.stop().then(() => {
                    html5QrCode.clear();
                  });
                } catch (e) {
                  console.error("❌ Invalid QR Code data", e);
                }
              },
              (error) => {
                // silent errors
              }
            )
            .catch((err) => {
              console.error("❌ Start failed", err);
            });
        } else {
          console.error("❌ No cameras found.");
        }
      })
      .catch((err) => {
        console.error("❌ Camera access error:", err);
      });

    return () => {
      html5QrCode
        .stop()
        .then(() => html5QrCode.clear())
        .catch((err) => console.warn("Error during cleanup:", err));
    };
  }, [onScanSuccess]);

  return <div id={qrCodeRegionId} style={{ width: 300, height: 300 }} />;
};

export default QRScanner;
