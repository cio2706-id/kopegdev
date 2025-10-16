import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './LoanSimulation.css';

function LoanSimulation() {
  const { token } = useAuth();
  const [amount, setAmount] = useState(1000000);
  const [tenure, setTenure] = useState(12);
  const [monthlyInstallment, setMonthlyInstallment] = useState(0);
  const [message, setMessage] = useState('');
  const interestRate = 0.015;

  useEffect(() => {
    if (amount > 0 && tenure > 0) {
      const totalInterest = amount * interestRate * tenure;
      const totalRepayment = amount + totalInterest;
      const installment = totalRepayment / tenure;
      setMonthlyInstallment(installment);
    } else {
      setMonthlyInstallment(0);
    }
  }, [amount, tenure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!token) {
      setMessage('You must be logged in to apply for a loan.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/loan-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ amount, tenure }),
      });

      const data = await response.json();

      if (response.status === 201) {
        setMessage('Pengajuan pinjaman berhasil dikirim!');
      } else {
        setMessage(data.message || 'Terjadi kesalahan saat mengajukan pinjaman.');
      }
    } catch (err) {
      setMessage('Gagal terhubung ke server.');
    }
  };

  return (
    <div className="loan-simulation-container">
      <h4>Simulasi & Pengajuan Pinjaman</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Jumlah Pinjaman (Rp)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            step="100000"
            min="1000000"
            max="50000000"
          />
        </div>
        <div className="form-group">
          <label htmlFor="tenure">Jangka Waktu (Bulan)</label>
          <input
            type="number"
            id="tenure"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            min="3"
            max="36"
          />
        </div>
        <div className="simulation-result">
          <h5>Estimasi Angsuran per Bulan:</h5>
          <p>Rp {monthlyInstallment.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        <button type="submit">Ajukan Pinjaman</button>
        {message && <p className="submission-message">{message}</p>}
      </form>
    </div>
  );
}

export default LoanSimulation;