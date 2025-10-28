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

  const speakText = (text) => {
    if (!("speechSynthesis" in window)) {
      console.warn("Speech synthesis not supported.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  };

  const handleQRFileChange = (e) => setQrFile(e.target.files[0]);

  const handleQRScan = async () => {
    if (!qrFile) return setStatus("Select a QR image first");

    const formData = new FormData();
    formData.append("image", qrFile);

    try {
      const res = await postData("/qr/scan", formData, true);

      if (res.status === "success" && res.data) {
        const { merchantName, amount } = res.data;
        const msg = `QR scanned successfully. Payment of ₹${amount} to ${merchantName}.`;
        setQrData(res.data);
        setStatus(msg);
        speakText(msg);
      } else {
        setStatus("QR scan failed. Please try again.");
        speakText("QR scan failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("QR scan failed");
      speakText("QR scan failed. Please try again.");
    }
  };

  const handlePinSubmit = async (pin) => {
    try {
      const res = await postData("/auth/braille", { pin });
      setStatus(res.message);
      setPinVerified(res.auth);
      speakText(res.message);
    } catch (err) {
      console.error(err);
      setStatus("Authentication error");
      speakText("Authentication error. Please re-enter your PIN.");
    }
  };

  // Step 3: Payment
  const handlePayment = async () => {
    if (!qrData) return setStatus("Please scan a QR first");

    try {
      const res = await postData("/payment/process", {
        amount: qrData.amount,
        merchant: qrData.merchantName,
        method: "braille",
      });

      setStatus(res.message);
      speakText(res.message);

      setPinVerified(false);
      setQrData(null);
    } catch (err) {
      console.error(err);
      setStatus("Payment failed");
      speakText("Payment failed. Please try again.");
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
          <p>Merchant: {qrData.merchantName}</p>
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
