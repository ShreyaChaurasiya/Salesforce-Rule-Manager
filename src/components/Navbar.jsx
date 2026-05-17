import React from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../api/salesforceApi";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">
        <span className="navbar-logo">☁️</span>
        <span className="navbar-title">
          SF Rule Manager
        </span>
      </div>


      <div className="navbar-right">
        <button
          className="nav-link"
          onClick={() => navigate("/dashboard")}
        >
          📋 Rules
        </button>
        <button
          className="nav-link"
          onClick={() => navigate("/logs")}
        >
          📜 Logs
        </button>
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>
      </div>
    </nav>
  );
}