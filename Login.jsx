import React, { useState } from 'react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLoginSuccess();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
      <div style={{background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
        <h2 style={{textAlign: 'center'}}>Admin Login</h2>

        {error && <p style={{color: 'red'}}>{error}</p>}

        <form onSubmit={handleSubmit}>

          <div>

            <label>Username</label>

            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

          </div>

          <div>

            <label>Password</label>

            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          </div>

          <button type="submit">Login</button>

        </form>

      </div>

    </div>

  );

}
