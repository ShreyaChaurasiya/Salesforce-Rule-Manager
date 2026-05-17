import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import CallbackPage from "./pages/CallbackPage";
import DashboardPage from "./pages/DashboardPage";
import LogsPage from "./pages/LogsPage";
import "./styles/App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"
          element={<HomePage />} />
        <Route path="/callback"
          element={<CallbackPage />} />
        <Route path="/dashboard"
          element={<DashboardPage />} />
        <Route path="/logs"
          element={<LogsPage />} />
      </Routes>
    </BrowserRouter>
  );
}