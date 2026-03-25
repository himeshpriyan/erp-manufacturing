import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp, X, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

const STATUS_BADGE = { Paid: 'badge-success', Partial: 'badge-warning', Pending: 'badge-danger' };

export default function Purchases() {
  const { purchases, suppliers, products, addPurchase } = useApp();
  const [expanded, setExpanded] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ supplierId: '', date: new Date().toISOString().split('T')[0], paid: 0, status: 'Pending' });
  const [items, setItems] = useState([{ productId: '', name: '', qty: 1, costPrice: 0 }]);
  const [errors, setErrors] = useState({});

  const total = items.reduce((s, i) => s + (i.qty || 0) * (i.costPrice || 0), 0);

  const updateItem = (idx, key, val) => {
    setItems(prev => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], [key]: val };
      if (key === 'productId') {
        const p = products.find(x => x.id === val);
        if (p) updated[idx] = { ...updated[idx], name: p.name, costPrice: p.costPrice };
      }
      return updated;
    });
  };

  const addItem = () => setItems(prev => [...prev, { productId: '', name: '', qty: 1, costPrice: 0 }]);
  const removeItem = (idx) => setItems(prev => prev.filter((_, i) => i !== idx));

  const validate = () => {
    const e = {};
    if (!form.supplierId) e.supplier = 'Select supplier';
    if (items.some(i => !i.productId && !i.name)) e.items = 'All items must have a product name';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const supplier = suppliers.find(s => s.id === form.supplierId);
    addPurchase({ ...form, paid: Number(form.paid), supplierName: supplier?.name || '', total, items });
    setShowModal(false);
    setForm({ supplierId: '', date: new Date().toISOString().split('T')[0], paid: 0, status: 'Pending' });
    setItems([{ productId: '', name: '', qty: 1, costPrice: 0 }]);
    setErrors({});
  };

  const getStatus = (p) => p.paid >= p.total ? 'Paid' : p.paid > 0 ? 'Partial' : 'Pending';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Purchases (Inward)</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Track inward stock purchases from suppliers</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> New Purchase</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { l: 'Total Purchases', v: formatCurrency(purchases.reduce((s, p) => s + p.total, 0)), a: '#6366f1' },
          { l: 'Amount Paid', v: formatCurrency(purchases.reduce((s, p) => s + p.paid, 0)), a: '#10b981' },
          { l: 'Outstanding', v: formatCurrency(purchases.reduce((s, p) => s + (p.total - p.paid), 0)), a: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '14px 16px', borderTop: `2px solid ${s.a}` }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{s.l}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.a, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Purchase list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {purchases.map(p => {
          const status = getStatus(p);
          const isOpen = expanded === p.id;
          return (
            <div key={p.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px', cursor: 'pointer' }} onClick={() => setExpanded(isOpen ? null : p.id)}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={18} color="var(--accent)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{p.supplierName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.id} · {formatDate(p.date)}</div>
                </div>
                <div style={{ textAlign: 'right', marginRight: 8 }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-white)' }}>{formatCurrency(p.total)}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Paid: {formatCurrency(p.paid)}</div>
                </div>
                <span className={`badge ${STATUS_BADGE[status]}`}>{status}</span>
                {isOpen ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
              </div>
              {isOpen && (
                <div style={{ borderTop: '1px solid var(--border)', padding: '16px' }}>
                  <table className="data-table">
                    <thead><tr><th>Product</th><th>Qty</th><th>Cost Price</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                    <tbody>
                      {p.items.map((item, i) => (
                        <tr key={i}>
                          <td>{item.name}</td>
                          <td>{item.qty}</td>
                          <td>{formatCurrency(item.costPrice)}</td>
                          <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatCurrency(item.qty * item.costPrice)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12, gap: 24 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Outstanding: <strong style={{ color: status === 'Paid' ? 'var(--success)' : 'var(--warning)' }}>{formatCurrency(p.total - p.paid)}</strong></div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Total: <strong>{formatCurrency(p.total)}</strong></div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <span className="modal-title">New Purchase Entry</span>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Supplier *</label>
                  <select className="form-select" value={form.supplierId} onChange={e => setForm(p => ({ ...p, supplierId: e.target.value }))} style={errors.supplier ? { borderColor: 'var(--danger)' } : {}}>
                    <option value="">-- Select Supplier --</option>
                    {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  {errors.supplier && <div className="form-error">{errors.supplier}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Purchase Date</label>
                  <input type="date" className="form-input" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label className="form-label" style={{ margin: 0 }}>Items</label>
                  <button className="btn btn-secondary btn-sm" onClick={addItem}><Plus size={12} /> Add Item</button>
                </div>
                {errors.items && <div className="form-error" style={{ marginBottom: 8 }}>{errors.items}</div>}
                {items.map((item, idx) => (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                    <div>
                      <select className="form-select" style={{ fontSize: 12 }} value={item.productId} onChange={e => updateItem(idx, 'productId', e.target.value)}>
                        <option value="">-- Product --</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>
                    <input type="number" className="form-input" style={{ width: 70, fontSize: 12 }} placeholder="Qty" value={item.qty} onChange={e => updateItem(idx, 'qty', Number(e.target.value))} min="1" />
                    <input type="number" className="form-input" style={{ width: 100, fontSize: 12 }} placeholder="Cost ₹" value={item.costPrice} onChange={e => updateItem(idx, 'costPrice', Number(e.target.value))} />
                    {items.length > 1 && <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => removeItem(idx)}><X size={12} /></button>}
                  </div>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Amount Paid (₹)</label>
                  <input type="number" className="form-input" value={form.paid} onChange={e => setForm(p => ({ ...p, paid: Number(e.target.value) }))} min="0" max={total} />
                </div>
                <div className="form-group">
                  <label className="form-label">Total Amount</label>
                  <div style={{ padding: '10px 14px', fontWeight: 700, fontSize: 16, color: 'var(--success)' }}>{formatCurrency(total)}</div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Save Purchase</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
