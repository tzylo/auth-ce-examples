import axios from "axios";
// Access token stored in memory (safe, non-persistent)
let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;

  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

export const api = axios.create({
  baseURL: "http://localhost:7200/api/auth",
  withCredentials: true, // required for sending cookies
});

// ---------------- INTERCEPTOR: AUTO-REFRESH ON 401 ----------------
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (original.url?.includes("/refresh")) {
      setAccessToken(null);
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        // Attempt refresh
        const refreshRes = await api.post("/refresh");

        if (refreshRes.data?.accessToken) {
          const newAccessToken = refreshRes.data.accessToken;

          // Save new token in memory
          setAccessToken(newAccessToken);

          // Retry original request with new token
          original.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return api(original);
        }
      } catch (err) {
        // Refresh failed → logout
        setAccessToken(null);
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
