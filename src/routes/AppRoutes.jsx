import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Food from "../pages/Food";
import Education from "../pages/Education";
import Health from "../pages/Health";
import Governance from "../pages/Governance";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {

  const isLoggedIn = localStorage.getItem("currentUser");

  return (
    <Routes>

      {/* ROOT ROUTE */}
      <Route
        path="/"
        element={
          isLoggedIn
            ? <Navigate to="/dashboard" />
            : <Navigate to="/login" />
        }
      />

      {/* AUTH PAGES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* PROTECTED PAGES */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />

      <Route path="/food" element={
        <ProtectedRoute>
          <Food />
        </ProtectedRoute>
      } />

      <Route path="/education" element={
        <ProtectedRoute>
          <Education />
        </ProtectedRoute>
      } />

      <Route path="/health" element={
        <ProtectedRoute>
          <Health />
        </ProtectedRoute>
      } />

      <Route path="/governance" element={
        <ProtectedRoute>
          <Governance />
        </ProtectedRoute>
      } />

    </Routes>
  );
}
