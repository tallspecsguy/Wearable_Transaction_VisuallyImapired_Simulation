"use client";
import { useState } from "react";
import { Button } from "../components/ui/button";
import BrailleNumpad from "../components/BrailleNumpad";
import { postData } from "@/lib/apiClient";

export default function DashboardPage() {
  const [qrData, setQrData] = useState(null);
  const [pinVerified, setPinVerified] = useState(false);
  const [status, setStatus] = useState("");
  const [qrFile, setQrFile] = useState(null);

  // Step 1: QR Scan (with file upload)
  const handleQRFileChange = (e) => setQrFile(e.target.files[0]);
  const handleQRScan = async () => {
    if (!qrFile) return setStatus("Select a QR image first");
    const formData = new FormData();
    formData.append("image", qrFile);
    try {
      const res = await postData("/qr/scan", formData, true);
      setQrData(res.data);
      setStatus(`Payment of ₹${res.data.amount} to ${res.data.merchant_id}`);
    } catch (err) {
      console.error(err);
      setStatus("QR scan failed");
    }
  };

  // Step 2: PIN submission
  const handlePinSubmit = async (pin) => {
    try {
      const res = await postData("/auth/braille", { pin });
      setStatus(res.message);
      setPinVerified(res.auth);
    } catch (err) {
      console.error(err);
      setStatus("Authentication error");
    }
  };

  // Step 3: Payment
  const handlePayment = async () => {
    if (!qrData) return setStatus("Please scan a QR first");
    try {
      const res = await postData("/payment/process", {
        amount: qrData.amount,
        merchant: qrData.merchant_id,
        method: "braille",
      });
      setStatus(res.message);
      // Resetting for another payment
      setPinVerified(false);
      setQrData(null);
    } catch (err) {
      console.error(err);
      setStatus("Payment failed");
    }
  };

  return (
    <div className="p-6 space-y-6 text-center">
      <h1 className="text-2xl font-bold">Smart Wearable Payment Simulator</h1>
      <input type="file" accept="image/*" onChange={handleQRFileChange} />
      <Button onClick={handleQRScan} className="bg-blue-600 text-white">
        Scan QR Code
      </Button>
      {qrData && (
        <div>
          <p>Merchant: {qrData.merchant_id}</p>
          <p>Amount: ₹{qrData.amount}</p>
        </div>
      )}
      <BrailleNumpad onSubmitPin={handlePinSubmit} />
      {pinVerified && (
        <Button onClick={handlePayment} className="bg-green-600 text-white">
          Confirm Payment
        </Button>
      )}
      <div className="mt-4 p-2 border rounded-lg">
        <p className="font-semibold">Status:</p>
        <p>{status}</p>
      </div>
    </div>
  );
}
