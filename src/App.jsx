import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import SignIn from "./pages/SignIn";

function AppHeader() {
  return (
    <header style={{ background: "#1976d2", color: "white", padding: 12 }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 20 }}>CarShowroom</h1>
        <nav>
          <Link
            to="/"
            style={{ color: "white", marginRight: 12, textDecoration: "none" }}
          >
            Home
          </Link>

          <Link
            to="/login"
            style={{ color: "white", marginRight: 12, textDecoration: "none" }}
          >
            Login
          </Link>

          {/* ✅ زر Sign In الجديد */}
          <Link to="/signin" style={{ color: "white", textDecoration: "none" }}>
            Sign In
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppHeader />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<SignIn />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
