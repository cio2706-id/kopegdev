import React from 'react';
import './Connect.css';

function Connect() {
  // This is the authorization URL with the corrected scope
  const authUrl = 'https://account.accurate.id/oauth/authorize?client_id=8ca5968c-5231-4efe-92b5-d5878320f8d6&response_type=code&redirect_uri=http://localhost:5000/api/accurate-callback&scope=employee_view%20journal_voucher_save%20journal_voucher_view';

  return (
    <div className="connect-container">
      <div className="connect-box">
        <h2>Connect to Accurate API</h2>
        <p>To use this application, you first need to connect and authorize it with your Accurate Online account.</p>
        <a href={authUrl} className="connect-button">
          Connect to Accurate
        </a>
      </div>
    </div>
  );
}

export default Connect;