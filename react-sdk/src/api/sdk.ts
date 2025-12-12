import { TzyloAuth, tokenStore } from "@tzylo/auth-ce";

const auth = new TzyloAuth({
  baseURL: "http://localhost:7200",
});

export const register = async (email: string, password: string) => {
  return auth.auth.register(email, password);
};

// ---------------- LOGIN ----------------
export const login = async (email: string, password: string) => {
  const res = await auth.auth.login(email, password);

  if (res.data?.data?.accessToken) {
    console.log(res.data.data.accessToken);
    tokenStore.setToken(res.data.data.accessToken);
  }

  return res;
};

// ---------------- LOGOUT ----------------
export const logout = async () => {
  await auth.auth.logout();
  tokenStore.setToken(null);
};

// ---------------- PROFILE (Protected) ----------------
export const getProfile = async () => {
  return await auth.auth.me();
};

// ---------------- OTP: SEND ----------------
export const sendOtp = async (email: string) => {
  return auth.otp.send(email);
};

// ---------------- OTP: VERIFY ----------------
export const verifyOtp = async (email: string, otp: string) => {
  return auth.otp.verify(email,otp);
};

// ---------------- FORGOT PASSWORD: SEND OTP ----------------
export const sendForgotPasswordOtp = async (email: string) => {
  return auth.password.forgot(email);
};


// ---------------- FORGOT PASSWORD: RESET PASSWORD ----------------
export const resetPassword = async (
  email: string,
  otp: string,
  newPassword: string
) => {
  return auth.password.reset(email,otp,newPassword)
};

export const refresh = async () => {
    return auth.auth.refresh();
}
