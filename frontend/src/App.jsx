import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import AgentDashboard from "./pages/AgentDashboard";

export default function App() {
  const [session, setSession] = useState(() => {
    const savedSession =
      localStorage.getItem("deskhub_session");

    if (!savedSession) {
      return null;
    }

    try {
      return JSON.parse(savedSession);
    } catch {
      localStorage.removeItem("deskhub_session");
      return null;
    }
  });

  const [authPage, setAuthPage] = useState("login");

  function handleLogin(data) {
    localStorage.setItem(
      "deskhub_session",
      JSON.stringify(data)
    );

    setSession(data);
  }

  function handleLogout() {
    localStorage.removeItem("deskhub_session");
    setSession(null);
    setAuthPage("login");
  }

  if (!session) {
    if (authPage === "register") {
      return (
        <Register
          onSuccess={handleLogin}
          onSwitchToLogin={() =>
            setAuthPage("login")
          }
        />
      );
    }

    return (
      <Login
        onSuccess={handleLogin}
        onSwitchToRegister={() =>
          setAuthPage("register")
        }
      />
    );
  }

  if (session.user.role === "Customer") {
    return (
      <CustomerDashboard
        session={session}
        logout={handleLogout}
      />
    );
  }

  return (
    <AgentDashboard
      session={session}
      logout={handleLogout}
    />
  );
}