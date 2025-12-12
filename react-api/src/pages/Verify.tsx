import { useState } from "react";
import { sendOtp, verifyOtp } from "../api/auth";

export default function Verify() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    try {
      await sendOtp(email);
      setMessage("OTP sent to your email.");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleVerify = async () => {
    try {
      await verifyOtp(email, otp);
      setMessage("OTP verified successfully!");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div style={{ padding: 20 }} className="form">
      <h2>OTP Verification</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", margin: "8px 0" }}
      />

      <button onClick={handleSend}>Send OTP</button>

      <hr style={{ margin: "20px 0" }} />

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        style={{ display: "block", margin: "8px 0" }}
      />

      <button onClick={handleVerify}>Verify OTP</button>

      {message && <p>{message}</p>}
    </div>
  );
}
