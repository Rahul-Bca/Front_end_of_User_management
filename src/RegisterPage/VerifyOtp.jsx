import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function VerifyOtp() {
const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    params.append("email", email);
    params.append("otp", otp);
    params.append("name", name);

    const response = await fetch(`${import.meta.env.VITE_APP_URL}/verify-otp?${params.toString()}`, {
      method: 'POST',
    });

    const data = await response.text();
    setMessage(data);
  };

  return (
    <div>
      <form onSubmit={handleVerify}>
        <label>Name:</label><br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <label>OTP:</label><br />
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Verify OTP</button>
      </form>

      {message && <p style={{ marginTop: '20px', color: 'blue' }}>{message}</p>}
    </div>
  );
}

export default VerifyOtp;
