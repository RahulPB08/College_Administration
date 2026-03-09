// utils/RouteGuards.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Public Route - Only accessible when NOT authenticated
 * Redirects to dashboard if already logged in
 */
export const PublicRoute = () => {
  const { isAuthenticated } = useContext(AuthContext);
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <Outlet />;
};

/**
 * Private Route - Only accessible when authenticated
 * Redirects to login if not authenticated
 */
export const PrivateRoute = () => {
  const { isAuthenticated } = useContext(AuthContext);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
};

/**
 * Role-Based Route - Protects routes based on user roles
 * @param {Object} props
 * @param {Array} props.allowedRoles - Array of roles allowed to access this route
 * @param {string} props.redirectTo - Path to redirect if user is not authorized
 */
export const RoleBasedRoute = ({ allowedRoles, redirectTo = '/dashboard' }) => {
  const { isAuthenticated, user } = useContext(AuthContext);
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // If authenticated but role not allowed, redirect to specified path
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to={redirectTo} replace />;
  }
  
  // If authenticated and role is allowed, render the child routes
  return <Outlet />;
};

/**
 * Strict Role-Based Route - Only accessible by exact role match
 * More restrictive than RoleBasedRoute - requires exact role match
 * @param {Object} props
 * @param {string} props.role - Exact role required to access this route
 * @param {string} props.redirectTo - Path to redirect if user is not authorized
 */
export const StrictRoleRoute = ({ role, redirectTo = '/dashboard' }) => {
  const { isAuthenticated, user } = useContext(AuthContext);
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // If authenticated but role doesn't exactly match, redirect
  if (user?.role !== role) {
    return <Navigate to={redirectTo} replace />;
  }
  
  // If authenticated and role exactly matches, render the child routes
  return <Outlet />;
};