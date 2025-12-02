import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Not logged in
  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  // Role-based restriction
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their correct dashboard
    if (user.role === "admin") {
      return <Navigate to="/adminDashboard" replace />;
    } else {
      return <Navigate to="/dashboard" replace />;
    }
  }

  // ✅ Everything ok — allow access
  return children;
};

export default ProtectedRoute;
