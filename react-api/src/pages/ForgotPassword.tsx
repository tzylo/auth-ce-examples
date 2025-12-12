import { useState } from "react";
import { sendForgotPasswordOtp, resetPassword } from "../api/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [step, setStep] = useState<1 | 2>(1);
  const [message, setMessage] = useState("");

  const handleSendOtp = async () => {
    try {
      await sendForgotPasswordOtp(email);
      setMessage("OTP sent to your email.");
      setStep(2);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleReset = async () => {
    try {
      await resetPassword(email, otp, newPassword);
      setMessage("Password reset successfully! You can log in now.");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to reset password");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Forgot Password</h2>

      {step === 1 && (
        <div className="form">
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ display: "block", margin: "8px 0" }}
          />
          <button onClick={handleSendOtp}>Send OTP</button>
        </div>
      )}

      {step === 2 && (
        <div className="form">
          <p>Enter OTP and your new password.</p>

          <input
            placeholder="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ display: "block", margin: "8px 0" }}
          />

          <input
            placeholder="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={{ display: "block", margin: "8px 0" }}
          />

          <button onClick={handleReset}>Reset Password</button>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}
