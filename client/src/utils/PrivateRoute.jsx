import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from "../utils/AuthService";

const PrivateRoute = () => {
  const isAuthenticated = AuthService.isAuthenticated();
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // If authenticated, render the child routes
  return <Outlet />;
};

export default PrivateRoute;