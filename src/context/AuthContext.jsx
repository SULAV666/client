/**
 * Auth context for admin panel.
 * Handles JWT token persistence and login/logout state.
 */
import { createContext, useContext, useState, useEffect } from 'react';
// This import already points to our updated api.js which uses the Render URL
import { loginAdmin as loginAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    
    if (token && username) {
      setUser({ token, username });
    }
    setLoading(false);
  }, []);

  async function login(username, password) {
    try {
      // loginAPI now sends credentials to your live Render backend
      const data = await loginAPI(username, password);
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      
      setUser({ token: data.token, username: data.username });
      return data;
    } catch (err) {
      // Pass the specific error from Render back to the login page
      throw err;
    }
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}