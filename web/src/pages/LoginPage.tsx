import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../services/auth';
import { Login } from '../components/Login';

const LoginPage: React.FC = () => {
  const { user } = useAuth();

  // Redirect to dashboard if user is already authenticated
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Login />;
};

export default LoginPage;
