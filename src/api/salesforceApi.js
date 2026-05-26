import axios from "axios";

const API = axios.create({
  baseURL: "https://fantastic-reflection-production-fc69.up.railway.app",
  withCredentials: true,
});

// Salesforce Authentication
export const getAuthUrl = () =>
  API.get("/auth/salesforce");

export const checkStatus = () =>
  API.get("/auth/status");

export const logout = () =>
  API.post("/auth/logout");

// Rules APIs
export const getAllRules = () =>
  API.get("/api/rules");

export const toggleRule = (id, active, ruleName) =>
  API.put(`/api/rules/${id}`, {
    active,
    ruleName,
  });

export const toggleAllRules = (active) =>
  API.put("/api/rules/toggle-all", { active });

// Logs APIs
export const getLogs = () =>
  API.get("/api/logs");

export default API;