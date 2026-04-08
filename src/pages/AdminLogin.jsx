/**
 * AdminLogin — Secure login page for the admin panel.
 * Connects to the Render backend via AuthContext.
 */
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // This calls the login function in AuthContext, 
      // which now directs requests to your live Render URL.
      await login(username, password);
      
      // Navigate to the dashboard on successful authentication
      navigate('/admin/dashboard');
    } catch (err) {
      // Handle cloud connection errors or incorrect credentials
      const errorMessage = err.response?.data?.message || 'Login failed. Please check your connection or credentials.';
      setError(errorMessage);
      console.error('Admin Login Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <h1 className="admin-login__title">Admin Panel</h1>
        <p className="admin-login__subtitle">3 Sister Collection — Management</p>

        <form className="admin-login__form" onSubmit={handleSubmit}>
          {error && <div className="admin-login__error">{error}</div>}

          <div className="admin-login__field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter admin username"
              required
              autoFocus
            />
          </div>

          <div className="admin-login__field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="admin-login__submit"
            disabled={loading}
            id="admin-login-btn"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <Link to="/" className="admin-login__back">
          ← Back to Store
        </Link>
      </div>
    </div>
  );
}