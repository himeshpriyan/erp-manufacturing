import { useState, useRef, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, X, Package } from 'lucide-react';
import JsBarcode from 'jsbarcode';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

const CATEGORIES = ['Fabric', 'Saree', 'Readymade', 'Home Textile', 'Accessories'];

const BarcodeImg = ({ value }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && value) {
      try {
        JsBarcode(ref.current, value, { format: 'CODE128', width: 1.5, height: 40, displayValue: true, fontSize: 10, margin: 4, background: '#ffffff', lineColor: '#000000' });
      } catch (e) { console.warn('Barcode error:', e); }
    }
  }, [value]);
  return <svg ref={ref} />;
};

const emptyForm = { name: '', category: 'Fabric', price: '', costPrice: '', stock: '', unit: 'pcs', lowStockThreshold: '10' };

export default function Inventory() {
  const { products, addProduct, updateProduct, deleteProduct, getLowStockProducts } = useApp();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [barcodeModal, setBarcodeModal] = useState(null);

  const lowStock = getLowStockProducts();

  const filtered = products.filter(p =>
    (catFilter === 'All' || p.category === catFilter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode?.includes(search))
  );

  const setField = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Valid price required';
    if (!form.stock || isNaN(form.stock) || Number(form.stock) < 0) e.stock = 'Valid stock required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const data = { ...form, price: Number(form.price), costPrice: Number(form.costPrice) || Number(form.price) * 0.65, stock: Number(form.stock), lowStockThreshold: Number(form.lowStockThreshold) || 10 };
    if (editingProduct) updateProduct(editingProduct.id, data);
    else addProduct(data);
    setShowModal(false);
    setEditingProduct(null);
    setForm(emptyForm);
  };

  const openEdit = (p) => {
    setEditingProduct(p);
    setForm({ name: p.name, category: p.category, price: p.price, costPrice: p.costPrice, stock: p.stock, unit: p.unit, lowStockThreshold: p.lowStockThreshold });
    setShowModal(true);
    setErrors({});
  };

  const openAdd = () => { setEditingProduct(null); setForm(emptyForm); setShowModal(true); setErrors({}); };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Inventory</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Manage products, stock levels, and barcodes</p>
      </div>

      {lowStock.length > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: 16 }}>
          ⚠️ <strong>{lowStock.length} products</strong> are below their minimum stock threshold. Consider reordering.
        </div>
      )}

      <div className="toolbar">
        <div className="search-bar" style={{ flex: 1, maxWidth: 320 }}>
          <Search size={15} color="var(--text-muted)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or barcode..." />
        </div>
        <select className="form-select" style={{ width: 'auto' }} value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          {['All', ...CATEGORIES].map(c => <option key={c}>{c}</option>)}
        </select>
        <div className="toolbar-spacer" />
        <button className="btn btn-primary" onClick={openAdd}><Plus size={16} /> Add Product</button>
      </div>

      {/* Summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        {[
          { label: 'Total SKUs', value: products.length },
          { label: 'Low Stock', value: lowStock.length, accent: '#ef4444' },
          { label: 'Total Stock Value', value: formatCurrency(products.reduce((s, p) => s + p.price * p.stock, 0)) },
          { label: 'Categories', value: CATEGORIES.length },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '12px 14px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.accent || 'var(--text-white)', marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr>
              <th>Product</th><th>Category</th><th>Price</th><th>Cost</th>
              <th>Stock</th><th>Barcode</th><th>Status</th><th>Actions</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No products found</td></tr>
              ) : filtered.map(p => {
                const isLow = p.stock <= p.lowStockThreshold;
                return (
                  <tr key={p.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.id}</div>
                    </td>
                    <td><span className="badge badge-accent">{p.category}</span></td>
                    <td style={{ fontWeight: 600, color: 'var(--text-white)' }}>{formatCurrency(p.price)}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{formatCurrency(p.costPrice)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div>{p.stock} {p.unit}</div>
                        <div className="progress-bar-wrap" style={{ width: 50, height: 4 }}>
                          <div className="progress-bar" style={{ width: `${Math.min(100, (p.stock / (p.lowStockThreshold * 5)) * 100)}%`, background: isLow ? 'var(--danger)' : 'var(--success)' }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <button onClick={() => setBarcodeModal(p)} className="btn btn-ghost btn-sm" style={{ fontFamily: 'monospace', fontSize: 11 }}>
                        {p.barcode?.slice(0, 8)}…
                      </button>
                    </td>
                    <td><span className={`badge ${isLow ? 'badge-danger' : 'badge-success'}`}>{isLow ? 'Low Stock' : 'In Stock'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}><Edit2 size={13} /></button>
                        <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => { if (window.confirm(`Delete ${p.name}?`)) deleteProduct(p.id); }}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editingProduct ? 'Edit Product' : 'Add New Product'}</span>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input className="form-input" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="e.g. Cotton Fabric (White)" style={errors.name ? { borderColor: 'var(--danger)' } : {}} />
                {errors.name && <div className="form-error">{errors.name}</div>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setField('category', e.target.value)}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Unit</label>
                  <select className="form-select" value={form.unit} onChange={e => setField('unit', e.target.value)}>
                    {['pcs', 'meters', 'spools', 'sets', 'packs', 'kg'].map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Selling Price (₹) *</label>
                  <input type="number" className="form-input" value={form.price} onChange={e => setField('price', e.target.value)} placeholder="0" style={errors.price ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.price && <div className="form-error">{errors.price}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Cost Price (₹)</label>
                  <input type="number" className="form-input" value={form.costPrice} onChange={e => setField('costPrice', e.target.value)} placeholder="0" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Current Stock *</label>
                  <input type="number" className="form-input" value={form.stock} onChange={e => setField('stock', e.target.value)} placeholder="0" style={errors.stock ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.stock && <div className="form-error">{errors.stock}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Low Stock Alert At</label>
                  <input type="number" className="form-input" value={form.lowStockThreshold} onChange={e => setField('lowStockThreshold', e.target.value)} placeholder="10" />
                </div>
              </div>
              {!editingProduct && <div className="alert alert-info"><Package size={14} /> Barcode will be auto-generated on save.</div>}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editingProduct ? 'Save Changes' : 'Add Product'}</button>
            </div>
          </div>
        </div>
      )}

      {/* Barcode Modal */}
      {barcodeModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Barcode — {barcodeModal.name}</span>
              <button onClick={() => setBarcodeModal(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <div style={{ background: 'white', display: 'inline-block', padding: '16px 24px', borderRadius: 8 }}>
                <BarcodeImg value={barcodeModal.barcode} />
              </div>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-secondary)' }}>{barcodeModal.barcode}</div>
              <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600 }}>{barcodeModal.name}</div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setBarcodeModal(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => window.print()}>🖨️ Print Barcode</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
