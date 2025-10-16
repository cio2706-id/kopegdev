import React from 'react';
import { useAuth } from '../../context/AuthContext';
import AnggotaDashboard from '../AnggotaDashboard/AnggotaDashboard';
import PengurusDashboard from '../PengurusDashboard/PengurusDashboard';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();

  console.log('[Dashboard] Rendering with user object:', user);

  if (!user) {
    // This case should ideally be handled by a protected route,
    // but for now, it prevents crashing if the dashboard is accessed directly.
    return (
      <div className="dashboard-container">
        <h2>Access Denied</h2>
        <p>You must be logged in to view this page.</p>
      </div>
    );
  }

  // FIX: Check for user.userType, not user.type
  return (
    <div className="dashboard-container">
      {user.userType === 'anggota' ? <AnggotaDashboard /> : <PengurusDashboard />}
    </div>
  );
}

export default Dashboard;
