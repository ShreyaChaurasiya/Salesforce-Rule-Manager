import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthUrl, checkStatus } from "../api/salesforceApi";
import "../styles/App.css";

export default function HomePage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    
    checkStatus()
      .then((res) => {
        if (res.data.loggedIn) {
          navigate("/dashboard");
        } else {
          setChecking(false);
        }
      })
      .catch(() => setChecking(false));
  }, []);

  const handleLogin = async () => {
    try {
      const res = await getAuthUrl();
      window.location.href = res.data.authUrl;
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  if (checking) {
    return (
      <div className="loader-container">
        <div className="loader"></div>
        <p>Checking session...</p>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-card">
        
        <div className="home-logo">☁️</div>

        <h1 className="home-title">
          Salesforce Rule Manager
        </h1>

        <p className="home-subtitle">
          Manage your Salesforce Validation
          Rules from one simple dashboard
        </p>

        <div className="home-features">
          <div className="feature-item">
            ✅ View all validation rules
          </div>
          <div className="feature-item">
            🔄 Activate or deactivate rules
          </div>
          <div className="feature-item">
            📋 Full activity history
          </div>
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          🔐 Login with Salesforce
        </button>

        <p className="home-note">
          Powered by Salesforce OAuth 2.0
        </p>
      </div>
    </div>
  );
}