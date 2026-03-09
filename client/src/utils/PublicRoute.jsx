import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from "../utils/AuthService";

const PublicRoute = () => {
  const isAuthenticated = AuthService.isAuthenticated();
  
  // If user is already authenticated, redirect to dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  // If not authenticated, allow access to public routes
  return <Outlet />;
};

export default PublicRoute;