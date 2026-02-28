import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Html5Qrcode } from "html5-qrcode";
import { useBlueprint } from "../context/BlueprintContext.jsx";

const ScanPage = () => {
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);
  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);
  const navigate = useNavigate();
  const { loadDemoBlueprint } = useBlueprint();

  useEffect(() => {
    const startScanner = async () => {
      try {
        const html5QrCode = new Html5Qrcode("qr-reader");
        html5QrCodeRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            html5QrCode.stop().catch(() => {});
            try {
              const data = JSON.parse(decodedText);
              if (data.blueprintId) {
                // In production, fetch from backend using blueprintId
                loadDemoBlueprint();
                navigate("/ar-navigation");
              }
            } catch {
              loadDemoBlueprint();
              navigate("/ar-navigation");
            }
          },
          () => {}
        );
        setScanning(true);
      } catch (err) {
        setError("Camera access denied. Please allow camera permissions.");
      }
    };

    startScanner();

    return () => {
      if (html5QrCodeRef.current?.isScanning) {
        html5QrCodeRef.current.stop().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gradient-radial-hero px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold font-display text-foreground mb-2">Scan QR Code</h1>
          <p className="text-muted-foreground text-sm">Point your camera at the building's QR code to start navigation</p>
        </div>

        <div className="relative glass rounded-2xl p-4 neon-border overflow-hidden">
          <div id="qr-reader" ref={scannerRef} className="rounded-xl overflow-hidden" />

          {scanning && (
            <div className="absolute inset-4 pointer-events-none rounded-xl border-2 border-primary/30">
              <div className="absolute left-0 right-0 h-0.5 bg-primary/60 animate-scan-line" />
            </div>
          )}
        </div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 glass rounded-xl text-center">
            <p className="text-destructive text-sm mb-3">{error}</p>
            <button
              onClick={() => { loadDemoBlueprint(); navigate("/ar-navigation"); }}
              className="text-primary text-sm hover:text-primary/80 transition-colors"
            >
              Try Demo Instead →
            </button>
          </motion.div>
        )}

        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full py-3 rounded-xl glass text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          ← Back to Home
        </button>
      </motion.div>
    </div>
  );
};

export default ScanPage;
