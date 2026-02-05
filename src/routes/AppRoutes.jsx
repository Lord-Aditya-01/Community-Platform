import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Food from "../pages/Food";
import Education from "../pages/Education";
import Health from "../pages/Health";
import Governance from "../pages/Governance";

export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/dashboard" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/food" element={<Food />} />
      <Route path="/education" element={<Education />} />
      <Route path="/health" element={<Health />} />
      <Route path="/governance" element={<Governance />} />

    </Routes>
  );
}
