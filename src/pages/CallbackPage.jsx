import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/App.css";

export default function CallbackPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(
    "Processing login..."
  );

  useEffect(() => {
    // After OAuth callback backend handles
    // token — just redirect to dashboard
    setStatus("Login successful! Redirecting...");
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  }, []);

  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p>{status}</p>
    </div>
  );
}