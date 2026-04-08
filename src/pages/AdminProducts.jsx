/**
 * AdminProducts — Full CRUD interface for product management.
 * Features: data table, add/edit form modal, size checkboxes,
 * stock toggle, image upload, delete confirmation.
 */
import { useState, useEffect, useCallback } from 'react';
import {
  getProducts as fetchProducts, // Renamed to match the updated service
  createProduct,
  updateProduct,
  deleteProduct
} from '../services/api';

const CATEGORIES = ['Sarees', 'Kurta Sets', 'Lehenga Choli', 'Nepali Cultural Wear'];
const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

// The bridge to your Render backend for images
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const emptyForm = {
  name: '', price: '', description: '', category: CATEGORIES[0],
  sizes: [], in_stock: true, image: null
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [imagePreview, setImagePreview] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadProducts = useCallback(async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      console.error('Failed to load products from Render:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  /* ── Form helpers ── */
  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setImagePreview(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product.id || product._id); // Support for MongoDB _id
    setForm({
      name: product.name,
      price: String(product.price),
      description: product.description || '',
      category: product.category,
      sizes: product.sizes || [],
      in_stock: product.in_stock,
      image: null 
    });
    // Reference the Render URL for existing cloud images
    setImagePreview(product.image ? `${API_URL}/uploads/${product.image}` : null);
    setShowForm(true);
  };

  const toggleSize = (size) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm(prev => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  /* ── CRUD actions ── */
  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('price', form.price);
      fd.append('description', form.description);
      fd.append('category', form.category);
      fd.append('sizes', JSON.stringify(form.sizes));
      fd.append('in_stock', form.in_stock ? 'true' : 'false');
      if (form.image) fd.append('image', form.image);

      const token = localStorage.getItem('token'); // Auth token for the backend

      if (editingId) {
        await updateProduct(editingId, fd, token);
      } else {
        await createProduct(fd, token);
      }

      setShowForm(false);
      await loadProducts();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const token = localStorage.getItem('token');
      await deleteProduct(deleteTarget.id || deleteTarget._id, token);
      setDeleteTarget(null);
      await loadProducts();
    } catch (err) {
      alert('Failed to delete product from server');
    }
  };

  /* ── Filtered products ── */
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="spinner-wrap"><div className="spinner" /></div>;
  }

  return (
    <div>
      <div className="admin-main__header">
        <h1 className="admin-main__title">Products</h1>
        <p className="admin-main__subtitle">Manage your clothing inventory</p>
      </div>

      {/* Toolbar */}
      <div className="admin-products__toolbar">
        <button className="admin-products__add-btn" onClick={openAddForm} id="add-product-btn">
          ＋ Add Product
        </button>
        <input
          className="admin-products__search"
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          id="product-search"
        />
      </div>

      {/* Products Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Sizes</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id || p._id}>
                <td>
                  {p.image ? (
                    <img className="admin-table__img" src={`${API_URL}/uploads/${p.image}`} alt={p.name} />
                  ) : (
                    <div className="admin-table__img" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'var(--admin-surface-hover)', fontSize: '1.2rem'
                    }}>👗</div>
                  )}
                </td>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td style={{ color: 'var(--admin-text-muted)' }}>{p.category}</td>
                <td style={{ fontWeight: 600 }}>रू {p.price?.toLocaleString('en-NP')}</td>
                <td style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
                  {p.sizes?.join(', ') || '—'}
                </td>
                <td>
                  <span className={`admin-table__stock-badge ${p.in_stock ? 'admin-table__stock-badge--in' : 'admin-table__stock-badge--out'}`}>
                    {p.in_stock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td>
                  <div className="admin-table__actions">
                    <button
                      className="admin-table__action-btn admin-table__action-btn--edit"
                      onClick={() => openEditForm(p)}
                      title="Edit"
                    >✏️ Edit</button>
                    <button
                      className="admin-table__action-btn admin-table__action-btn--delete"
                      onClick={() => setDeleteTarget(p)}
                      title="Delete"
                    >🗑️ Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--admin-text-muted)' }}>
          No products found.
        </div>
      )}

      {/* ── Add/Edit Form Modal ── */}
      {showForm && (
        <div className="admin-form-modal" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <form className="admin-form" onSubmit={handleSave}>
            <h2 className="admin-form__title">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </h2>

            <div className="admin-form__grid">
              <div className="admin-form__field admin-form__field--full">
                <label htmlFor="pf-name">Product Name</label>
                <input id="pf-name" type="text" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="admin-form__field">
                <label htmlFor="pf-price">Price (रू)</label>
                <input id="pf-price" type="number" required value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} />
              </div>
              <div className="admin-form__field">
                <label htmlFor="pf-category">Category</label>
                <select id="pf-category" value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="admin-form__field admin-form__field--full">
                <label>Available Sizes</label>
                <div className="admin-form__sizes">
                  {ALL_SIZES.map(size => (
                    <label key={size} className="admin-form__size-check">
                      <input type="checkbox" checked={form.sizes.includes(size)} onChange={() => toggleSize(size)} />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="admin-form__field admin-form__field--full">
                <label>Product Image</label>
                <div className="admin-form__file-input">
                  <label className="admin-form__file-label">
                    📷 {form.image ? form.image.name : 'Click to upload image'}
                    <input type="file" accept="image/*" onChange={handleImageChange} id="pf-image" />
                  </label>
                  {imagePreview && <img className="admin-form__preview" src={imagePreview} alt="Preview" />}
                </div>
              </div>
              <div className="admin-form__actions">
                <button type="submit" className="admin-form__save" disabled={saving}>{saving ? 'Saving…' : 'Save Product'}</button>
                <button type="button" className="admin-form__cancel" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ── Delete Confirmation ── */}
      {deleteTarget && (
        <div className="confirm-modal">
          <div className="confirm-modal__card">
            <div className="confirm-modal__icon">⚠️</div>
            <h3>Delete Product?</h3>
            <p>Are you sure you want to delete <strong>"{deleteTarget.name}"</strong>?</p>
            <div className="confirm-modal__actions">
              <button className="confirm-modal__delete" onClick={handleDelete}>Yes, Delete</button>
              <button className="confirm-modal__cancel" onClick={() => setDeleteTarget(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}