import React from 'react';
import { Navigate } from 'react-router-dom';
import { Dashboard } from '../components/Dashboard';
import { useAuth } from '../services/auth';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Dashboard 
      onLogout={() => {
        window.location.href = '/';
      }} 
    />
  );
};

export default DashboardPage;
