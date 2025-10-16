import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './PengurusDashboard.css';

function PengurusDashboard() {
  const { token } = useAuth();
  const [loanApplications, setLoanApplications] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const fetchLoanApplications = async () => {
    if (!token) return;
    try {
      const response = await fetch('http://localhost:5000/api/loan-applications', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Failed to fetch loan applications.');
      const data = await response.json();
      setLoanApplications(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchLoanApplications();
  }, [token]);

  const handleApproval = async (id, action) => {
    setMessage('');
    setError('');
    try {
      const response = await fetch(`http://localhost:5000/api/loan-applications/${id}` , {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ action }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update application status.');
      
      setMessage(`Application ${id} has been ${action}d.`);
      // Refresh the list of applications
      fetchLoanApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="pengurus-dashboard">
      <h3>Loan Application Management</h3>
      {error && <p className="error-message">{error}</p>}
      {message && <p className="message">{message}</p>}
      <div className="application-list">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Member Name</th>
              <th>Amount</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loanApplications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.memberName}</td>
                <td>{app.amount}</td>
                <td>{app.tenure}</td>
                <td>{app.status}</td>
                <td>
                  {app.status !== 'Approved' && app.status !== 'Rejected' && (
                    <>
                      <button onClick={() => handleApproval(app.id, 'approve')} className="approve-btn">Approve</button>
                      <button onClick={() => handleApproval(app.id, 'reject')} className="reject-btn">Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PengurusDashboard;