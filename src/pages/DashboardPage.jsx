import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllRules,
  toggleAllRules,
  checkStatus
} from "../api/salesforceApi";
import Navbar from "../components/Navbar";
import RuleCard from "../components/RuleCard";
import "../styles/App.css";

export default function DashboardPage() {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [actionLoading, setActionLoading] =
    useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check login first
    checkStatus().then((res) => {
      if (!res.data.loggedIn) {
        navigate("/");
      } else {
        fetchRules();
      }
    });
  }, []);

  const fetchRules = async () => {
    setLoading(true);
    try {
      const res = await getAllRules();
      setRules(res.data);
    } catch (err) {
      showMessage("Error fetching rules ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAll = async (active) => {
    setActionLoading(true);
    try {
      const res = await toggleAllRules(active);
      showMessage(res.data.message);
      fetchRules();
    } catch (err) {
      showMessage("Error updating rules ❌");
    } finally {
      setActionLoading(false);
    }
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const activeCount = rules.filter(
    (r) => r.active).length;
  const inactiveCount = rules.length - activeCount;

  return (
    <div>
      <Navbar />

      <div className="dashboard">

        
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">
              📋 Validation Rules
            </h2>
            <p className="dashboard-subtitle">
              Account Object — Salesforce
            </p>
          </div>

          
          <div className="stats-row">
            <div className="stat-box stat-total">
              <span className="stat-number">
                {rules.length}
              </span>
              <span className="stat-label">
                Total
              </span>
            </div>
            <div className="stat-box stat-active">
              <span className="stat-number">
                {activeCount}
              </span>
              <span className="stat-label">
                Active
              </span>
            </div>
            <div className="stat-box stat-inactive">
              <span className="stat-number">
                {inactiveCount}
              </span>
              <span className="stat-label">
                Inactive
              </span>
            </div>
          </div>
        </div>

        
        {message && (
          <div className="toast">{message}</div>
        )}

        {/* Action Buttons */}
        <div className="action-bar">
          <button
            className="btn btn-green"
            onClick={() => handleToggleAll(true)}
            disabled={actionLoading}
          >
            ✅ Activate All
          </button>
          <button
            className="btn btn-red"
            onClick={() => handleToggleAll(false)}
            disabled={actionLoading}
          >
            ❌ Deactivate All
          </button>
          <button
            className="btn btn-blue"
            onClick={fetchRules}
            disabled={loading}
          >
            🔄 Refresh
          </button>
        </div>

        
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Loading rules...</p>
          </div>
        ) : rules.length === 0 ? (
          <div className="empty-state">
            <p>No validation rules found</p>
          </div>
        ) : (
          <div className="rules-grid">
            {rules.map((rule) => (
              <RuleCard
                key={rule.id}
                rule={rule}
                onRefresh={fetchRules}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}