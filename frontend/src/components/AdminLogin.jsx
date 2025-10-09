import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../hooks/usePortfolioData';

// Admin login that calls the backend auth endpoint, stores a JWT, and
// navigates to the protected admin area. Shows inline errors and a loader.
export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || 'Login failed');
      }
      const body = await res.json();
      sessionStorage.setItem('adminToken', body.token);
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '4rem', textAlign: 'center' }}>
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin} style={{ display: 'inline-block', marginTop: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter admin password"
            style={{ padding: '0.5rem', width: '300px' }}
            disabled={loading}
          />
          <button type="button" onClick={() => setShowPassword(s => !s)} style={{ marginLeft: '0.5rem' }}>
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {error && <div style={{ color: 'crimson', marginTop: '0.75rem' }}>{error}</div>}

        <div style={{ marginTop: '1rem' }}>
          <button type="submit" style={{ padding: '0.5rem 1rem' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </div>
      </form>
      
    </div>
  );
}
