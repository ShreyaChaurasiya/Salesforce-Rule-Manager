import React, { useState } from "react";
import { toggleRule } from "../api/salesforceApi";

export default function RuleCard({
  rule,
  onRefresh
}) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      await toggleRule(
        rule.id,
        !rule.active,
        rule.fullName
      );
      onRefresh();
    } catch (err) {
      console.error("Toggle error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`rule-card
      ${rule.active ? "card-active" : "card-inactive"}`}
    >
      <div className="rule-header">
        <h3 className="rule-name">
          {rule.fullName}
        </h3>
        <span className={`badge
          ${rule.active
            ? "badge-active"
            : "badge-inactive"}`}
        >
          {rule.active ? "● Active" : "● Inactive"}
        </span>
      </div>

      <p className="rule-description">
        {rule.description || "No description"}
      </p>

      <div className="rule-error">
        <span className="rule-label">
          Error Message:
        </span>
        <span> {rule.errorMessage}</span>
      </div>


      <button
        className={`toggle-btn
          ${rule.active
            ? "toggle-deactivate"
            : "toggle-activate"}`}
        onClick={handleToggle}
        disabled={loading}
      >
        {loading
          ? "⏳ Updating..."
          : rule.active
          ? "❌ Deactivate"
          : "✅ Activate"}
      </button>
    </div>
  );
}