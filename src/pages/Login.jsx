import React, { useState, useContext } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login({ username: username.trim(), password });
    if (res.success) {
      navigate("/");
    } else {
      setErr(res.message || "Login failed");
    }
  };

  return (
    <div
      className="login-page"
      style={{
        padding: 20,
        maxWidth: 420,
        margin: "40px auto",
        background: "white",
        borderRadius: 8,
      }}
    >
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Username</label>
          <br />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Password</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {err && <div style={{ color: "red", marginBottom: 10 }}>{err}</div>}
        <button type="submit" style={{ padding: "8px 12px" }}>
          Login
        </button>
      </form>
    </div>
  );
}

// <strong>admin / 1234</strong> (صلاحية admin) <br />
//<strong>user / pass</strong> (صلاحية sales)
