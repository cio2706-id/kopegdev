import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './AnggotaDashboard.css';
import LoanSimulation from '../LoanSimulation/LoanSimulation';

function AnggotaDashboard() {
  const { token } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!token) return;
      try {
        const response = await fetch('http://localhost:5000/api/dashboard-data', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch dashboard data. Please log in again.');
        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchData();
  }, [token]);

  const handleTestJournal = async () => {
    console.log('Testing /api/test-journal endpoint...');
    try {
      const response = await fetch('http://localhost:5000/api/test-journal', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      console.log('[Test Journal API Response]', data);
    } catch (err) {
      console.error('[Test Journal API Error]', err);
    }
  };

  const formatCurrency = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number || 0);
  };

  if (error) {
    return <div className="anggota-dashboard"><p className="error-message">{error}</p></div>;
  }

  if (!dashboardData) {
    return <div className="anggota-dashboard"><p>Loading dashboard...</p></div>;
  }

  return (
    <div className="anggota-dashboard">
      <button onClick={handleTestJournal} style={{ backgroundColor: 'orange', marginBottom: '1rem', padding: '10px', border: 'none', color: 'white', cursor: 'pointer' }}>
        Test Journal API
      </button>
      <h3>Dashboard Anggota: {dashboardData.name || 'Welcome'}</h3>
      <div className="summary-section">
        <div className="summary-card">
          <h4>Total Simpanan</h4>
          <p>{formatCurrency(dashboardData.openingBalance)}</p>
        </div>
        <div className="summary-card">
          <h4>Total Pinjaman (Utang)</h4>
          <p>{formatCurrency(dashboardData.utang)}</p>
        </div>
      </div>
      <LoanSimulation />
    </div>
  );
}

export default AnggotaDashboard;
