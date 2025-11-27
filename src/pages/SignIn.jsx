import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    const userData = { username, password };
    localStorage.setItem("carshowroom_newUser", JSON.stringify(userData));

    alert("Account created successfully!");
    navigate("/login");
  };

  return (
    <div
      style={{
        padding: 20,
        maxWidth: 420,
        margin: "40px auto",
        background: "#fff",
        borderRadius: 8,
      }}
    >
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Username</label>
          <br />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Confirm Password</label>
          <br />
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>

        {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

        <button type="submit" style={{ padding: "8px 12px" }}>
          Sign Up
        </button>
      </form>

      <p style={{ marginTop: 12, fontSize: 14 }}>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
}
