/**
 * AdminDashboard — Overview with stat cards and recent products.
 */
import { useState, useEffect } from 'react';
// Changed to import getProducts and alias it as fetchProducts to match your code
import { getProducts as fetchProducts } from '../services/api';

// This is the bridge to your Render backend for images
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(err => console.error('Dashboard load failed:', err))
      .finally(() => setLoading(false));
  }, []);

  const totalProducts = products.length;
  const inStock = products.filter(p => p.in_stock).length;
  const outOfStock = totalProducts - inStock;
  const categories = [...new Set(products.map(p => p.category))];

  if (loading) {
    return <div className="spinner-wrap"><div className="spinner" /></div>;
  }

  return (
    <div>
      <div className="admin-main__header">
        <h1 className="admin-main__title">Dashboard</h1>
        <p className="admin-main__subtitle">Welcome back to 3 Sister Collection admin</p>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-card__icon">📦</div>
          <div className="stat-card__label">Total Products</div>
          <div className="stat-card__value">{totalProducts}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">✅</div>
          <div className="stat-card__label">In Stock</div>
          <div className="stat-card__value">{inStock}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">🚫</div>
          <div className="stat-card__label">Out of Stock</div>
          <div className="stat-card__value">{outOfStock}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon">🏷️</div>
          <div className="stat-card__label">Categories</div>
          <div className="stat-card__value">{categories.length}</div>
        </div>
      </div>

      {/* Recent Products */}
      <div style={{ marginTop: '1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--admin-text)', fontSize: '1.2rem', marginBottom: '1rem' }}>
          Recent Products
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
          {products.slice(0, 6).map(p => (
            // Added check for both p.id and p._id for MongoDB compatibility
            <div key={p.id || p._id} className="stat-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                {p.image ? (
                  <img
                    // Updated to use the dynamic API_URL
                    src={`${API_URL}/uploads/${p.image}`}
                    alt={p.name}
                    style={{ width: 45, height: 45, borderRadius: 8, objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{
                    width: 45, height: 45, borderRadius: 8,
                    background: 'var(--admin-surface-hover)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem'
                  }}>👗</div>
                )}
                <div>
                  <div style={{ color: 'var(--admin-text)', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.3 }}>
                    {p.name}
                  </div>
                  <div style={{ color: 'var(--color-primary-light)', fontSize: '0.82rem', fontWeight: 700 }}>
                    रू {p.price?.toLocaleString('en-NP')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}