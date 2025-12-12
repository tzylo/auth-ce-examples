import { api, setAccessToken } from "./client";

// ---------------- REGISTER ----------------
export const register = async (email: string, password: string) => {
  return api.post("/register", { email, password });
};

// ---------------- LOGIN ----------------
export const login = async (email: string, password: string) => {
  const res = await api.post("/login", { email, password });

  if (res.data?.data?.accessToken) {
    setAccessToken(res.data.data.accessToken);
  }

  return res;
};

// ---------------- LOGOUT ----------------
export const logout = async () => {
  await api.post("/logout");
  setAccessToken(null);
};

// ---------------- PROFILE (Protected) ----------------
export const getProfile = async () => {
  const res = await api.get("/me");
  console.log(res.data)
  return res?.data
};

// ---------------- OTP: SEND ----------------
export const sendOtp = async (email: string) => {
  return api.post("/send-otp", { email });
};

// ---------------- OTP: VERIFY ----------------
export const verifyOtp = async (email: string, otp: string) => {
  return api.post("/verify-otp", { email, otp });
};

// ---------------- FORGOT PASSWORD: SEND OTP ----------------
export const sendForgotPasswordOtp = async (email: string) => {
  return api.post("/forgot-password", { email });
};


// ---------------- FORGOT PASSWORD: RESET PASSWORD ----------------
export const resetPassword = async (
  email: string,
  otp: string,
  newPassword: string
) => {
  return api.post("/set-new-password", {
    email,
    newPassword,
    otp,
  });
};
