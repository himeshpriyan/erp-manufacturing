import { useState } from 'react';
import { Plus, X, DollarSign, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function Suppliers() {
  const { suppliers, addSupplier, addSupplierPayment } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [form, setForm] = useState({ name: '', contact: '', phone: '', email: '', address: '', category: 'Fabric' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.phone.trim()) e.phone = 'Phone required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    addSupplier(form);
    setShowAddModal(false);
    setForm({ name: '', contact: '', phone: '', email: '', address: '', category: 'Fabric' });
    setErrors({});
  };

  const handlePay = () => {
    const amt = Number(payAmount);
    if (!amt || amt <= 0) return;
    addSupplierPayment(payModal.id, amt);
    setPayModal(null);
    setPayAmount('');
  };

  const totalOutstanding = suppliers.reduce((s, sup) => s + sup.outstanding, 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Suppliers</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Track suppliers, payments, and outstanding balances</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}><Plus size={16} /> Add Supplier</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { l: 'Total Suppliers', v: suppliers.length, a: '#6366f1' },
          { l: 'Total Purchased', v: formatCurrency(suppliers.reduce((s, sup) => s + sup.totalPurchased, 0)), a: '#10b981' },
          { l: 'Outstanding Balance', v: formatCurrency(totalOutstanding), a: totalOutstanding > 0 ? '#ef4444' : '#10b981' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '16px', borderTop: `2px solid ${s.a}` }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{s.l}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.a, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {totalOutstanding > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: 16 }}>
          ⚠️ You have <strong>{formatCurrency(totalOutstanding)}</strong> outstanding balance across {suppliers.filter(s => s.outstanding > 0).length} suppliers.
        </div>
      )}

      {/* Supplier Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {suppliers.map(sup => (
          <div key={sup.id} className="card" style={{ borderTop: `2px solid ${sup.outstanding > 0 ? '#ef4444' : '#10b981'}` }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
              <div className="avatar" style={{ width: 44, height: 44, fontSize: 16, background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                {sup.name.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{sup.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{sup.contact}</div>
                <span className="badge badge-accent" style={{ marginTop: 4 }}>{sup.category}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
              {[['📞 Phone', sup.phone], ['📧 Email', sup.email], ['💰 Purchased', formatCurrency(sup.totalPurchased)], ['📅 Last Pay', formatDate(sup.lastPayment)]].map(([l, v]) => (
                <div key={l} style={{ background: 'var(--bg-secondary)', padding: '8px 10px', borderRadius: 6 }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l}</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: sup.outstanding > 0 ? 'var(--danger-bg)' : 'var(--success-bg)', borderRadius: 8, border: `1px solid ${sup.outstanding > 0 ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)'}` }}>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>OUTSTANDING</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: sup.outstanding > 0 ? 'var(--danger)' : 'var(--success)' }}>
                  {sup.outstanding > 0 ? formatCurrency(sup.outstanding) : '✅ Cleared'}
                </div>
              </div>
              {sup.outstanding > 0 && (
                <button className="btn btn-success btn-sm" onClick={() => setPayModal(sup)}>
                  <CreditCard size={13} /> Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {payModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Record Payment — {payModal.name}</span>
              <button onClick={() => setPayModal(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'var(--danger-bg)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '14px', marginBottom: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>OUTSTANDING BALANCE</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--danger)' }}>{formatCurrency(payModal.outstanding)}</div>
              </div>
              <div className="form-group">
                <label className="form-label">Amount to Pay (₹)</label>
                <input type="number" className="form-input" placeholder="0" value={payAmount} onChange={e => setPayAmount(e.target.value)} max={payModal.outstanding} min="1" />
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[payModal.outstanding / 4, payModal.outstanding / 2, payModal.outstanding].map((a, i) => (
                  <button key={i} className="btn btn-secondary btn-sm" onClick={() => setPayAmount(a)}>{['25%', '50%', 'Full'][i]}</button>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setPayModal(null)}>Cancel</button>
              <button className="btn btn-success" onClick={handlePay} disabled={!payAmount || Number(payAmount) <= 0}>
                <CreditCard size={14} /> Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Supplier Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Add New Supplier</span>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[['Company Name *', 'name', 'Company name'], ['Contact Person', 'contact', 'Contact name'], ['Phone *', 'phone', '9XXXXXXXXX'], ['Email', 'email', 'email@example.com'], ['Address', 'address', 'City, State']].map(([label, key, ph]) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" placeholder={ph} value={form[key]} onChange={e => { setForm(p => ({ ...p, [key]: e.target.value })); setErrors(p => ({ ...p, [key]: '' })); }} style={errors[key] ? { borderColor: 'var(--danger)' } : {}} />
                  {errors[key] && <div className="form-error">{errors[key]}</div>}
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                  {['Fabric', 'Silk & Saree', 'Accessories', 'Threads', 'Others'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Add Supplier</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
