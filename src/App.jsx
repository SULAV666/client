/**
 * App — Root router configuration.
 * Public routes: StoreFront, Admin Login
 * Protected routes: Admin Dashboard, Admin Products
 */
import { BrowserRouter, Routes, Route, Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import StoreFront from './pages/StoreFront';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';

/* ── Protected Route Wrapper ── */
function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/admin" replace />;
  return <Outlet />;
}

/* ── Admin Layout with Sidebar ── */
function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? ' active' : '';

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar" id="admin-sidebar">
        <div className="admin-sidebar__brand">
          <div className="admin-sidebar__brand-name">
            3 Sister <span>Collection</span>
          </div>
          <div className="admin-sidebar__badge">Admin Panel</div>
        </div>

        <nav>
          <ul className="admin-sidebar__nav">
            <li>
              <Link to="/admin/dashboard" className={`admin-sidebar__link${isActive('/admin/dashboard')}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/admin/products" className={`admin-sidebar__link${isActive('/admin/products')}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Products
              </Link>
            </li>
            <li>
              <Link to="/" className="admin-sidebar__link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                View Store
              </Link>
            </li>
          </ul>
        </nav>

        <div className="admin-sidebar__footer">
          <div style={{ color: 'var(--admin-text-muted)', fontSize: '0.78rem', marginBottom: '0.5rem' }}>
            Signed in as <strong style={{ color: 'var(--admin-text)' }}>{user?.username}</strong>
          </div>
          <button className="admin-sidebar__logout" onClick={logout} id="admin-logout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
              <polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Log Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

/* ── App Root ── */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<StoreFront />} />
          <Route path="/admin" element={<AdminLogin />} />

          {/* Protected Admin */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<AdminProducts />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
