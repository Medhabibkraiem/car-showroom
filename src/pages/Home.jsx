import React, { useContext } from "react";
import CarList from "../components/CarList";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user, logout } = useContext(AuthContext);

  return (
    <main className="container">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Welcome, {user?.username}</h2>
        <div>
          <button onClick={logout} style={{ padding: "6px 10px" }}>
            Logout
          </button>
        </div>
      </header>

      <CarList />
    </main>
  );
}
