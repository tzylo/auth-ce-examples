import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Verify from "./pages/Verify";
import ForgotPassword from "./pages/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const navStyle = {
  display: "flex",
  gap: 20,
  padding: "12px 20px",
  justifyContent: "center",
  borderBottom: "1px solid #e5e5e5",
  background: "#fafafa",
  marginBottom: 30,
};

const linkStyle = {
  padding: "6px 12px",
  borderRadius: "6px",
  textDecoration: "none",
  fontSize: "15px",
  color: "#333",
};

const activeTabStyle = {
  ...linkStyle,
  background: "#e5edff", // light soft blue
  color: "#0736a4",
  fontWeight: "600",
  border: "1px solid #c9d8ff",
};


  return (
    <BrowserRouter>
      <nav style={navStyle}>
  <NavLink
    to="/register"
    style={({ isActive }) =>
      isActive ? activeTabStyle : linkStyle
    }
  >
    Register
  </NavLink>

  <NavLink
    to="/login"
    style={({ isActive }) =>
      isActive ? activeTabStyle : linkStyle
    }
  >
    Login
  </NavLink>

  <NavLink
    to="/otp"
    style={({ isActive }) =>
      isActive ? activeTabStyle : linkStyle
    }
  >
    OTP
  </NavLink>

  <NavLink
    to="/forgot-password"
    style={({ isActive }) =>
      isActive ? activeTabStyle : linkStyle
    }
  >
    Forgot Password
  </NavLink>

  <NavLink
    to="/dashboard"
    style={({ isActive }) =>
      isActive ? activeTabStyle : linkStyle
    }
  >
    Dashboard
  </NavLink>
</nav>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "420px",
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 0 12px rgba(0,0,0,0.06)",
          }}
        >
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/otp" element={<Verify />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Default route */}
            <Route path="*" element={<Login />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
