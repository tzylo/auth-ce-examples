import { useEffect, useState } from "react";
import { getProfile, logout } from "../api/auth";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.user))
      .catch(() => setError("Could not load profile"));
  }, []);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      {error && <p>{error}</p>}

      {user ? (
        <>
          <p>Welcome, <b>{user.email}</b></p>

          <h3>Tzylo Auth is working 🎉</h3>
          <p>
            You have successfully set up authentication and reached a protected route.
          </p>
          <p>
            This page is rendered only when the access token is valid and the refresh
            flow is working. Great job integrating Tzylo Auth!
          </p>

          <pre style={{ marginTop: 20, padding: 10, background: "#f5f5f5",textAlign: "left", display: "block"  }}>
            {JSON.stringify(user, null, 2)}
          </pre>

          <button onClick={handleLogout} style={{ marginTop: 20 }}>
            Logout
          </button>
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}
