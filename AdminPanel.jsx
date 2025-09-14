import React from 'react';
import WebsitePanel from './WebsitePanel';

export default function AdminPanel({ onLogout }) {
  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
        <h1>E-commerce Admin Panel</h1>
        <button onClick={onLogout} style={{background: 'red', color: 'white', padding: '0.5rem 1rem'}}>Logout</button>
      </div>
      <WebsitePanel />
    </div>
  );
}
