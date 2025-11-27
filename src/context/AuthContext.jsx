import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("carshowroom_user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  function login({ username, password }) {
    if (
      (username === "admin" && password === "1234") ||
      (username === "user" && password === "pass")
    ) {
      const userObj = {
        username,
        role: username === "admin" ? "admin" : "sales",
      };
      setUser(userObj);
      localStorage.setItem("carshowroom_user", JSON.stringify(userObj));
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("carshowroom_user");
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
