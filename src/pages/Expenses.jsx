import { useState } from 'react';
import { Plus, X, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

const CATEGORIES = ['Rent', 'Electricity', 'Salary', 'Transport', 'Marketing', 'Maintenance', 'Other'];
const CAT_ICONS = { Rent: '🏢', Electricity: '⚡', Salary: '👥', Transport: '🚚', Marketing: '📣', Maintenance: '🔧', Other: '📦' };

export default function Expenses() {
  const { expenses, addExpense, deleteExpense } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState('timeline');
  const [catFilter, setCatFilter] = useState('All');
  const [form, setForm] = useState({ category: 'Rent', amount: '', date: new Date().toISOString().split('T')[0], description: '', paymentMode: 'Cash' });
  const [errors, setErrors] = useState({});

  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));
  const filtered = sorted.filter(e => catFilter === 'All' || e.category === catFilter);

  const catTotals = {};
  CATEGORIES.forEach(c => { catTotals[c] = expenses.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0); });
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  const validate = () => {
    const e = {};
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Valid amount required';
    if (!form.description.trim()) e.description = 'Description required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    addExpense({ ...form, amount: Number(form.amount) });
    setShowModal(false);
    setForm({ category: 'Rent', amount: '', date: new Date().toISOString().split('T')[0], description: '', paymentMode: 'Cash' });
    setErrors({});
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Expenses</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Track and categorize all business expenses</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Expense</button>
      </div>

      {/* Summary Cards by Category */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10, marginBottom: 16 }}>
        <div className="card" style={{ padding: '14px', background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))', borderColor: 'rgba(239,68,68,0.3)' }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOTAL EXPENSES</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--danger)', marginTop: 4 }}>{formatCurrency(totalExpenses)}</div>
        </div>
        {CATEGORIES.filter(c => catTotals[c] > 0).map(c => (
          <div key={c} className="card" style={{ padding: '14px' }}>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
              <span style={{ fontSize: 14 }}>{CAT_ICONS[c]}</span>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.toUpperCase()}</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-white)' }}>{formatCurrency(catTotals[c])}</div>
            <div className="progress-bar-wrap" style={{ marginTop: 6 }}>
              <div className="progress-bar" style={{ width: `${Math.min(100, (catTotals[c] / totalExpenses) * 100)}%`, background: 'var(--danger)' }} />
            </div>
          </div>
        ))}
      </div>

      {/* View Toggle + Filter */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['timeline', 'table'].map(v => (
            <button key={v} onClick={() => setView(v)} className={`btn btn-sm ${view === v ? 'btn-primary' : 'btn-secondary'}`}>
              {v === 'timeline' ? '📅 Timeline' : '📋 Table'}
            </button>
          ))}
        </div>
        <div className="toolbar-spacer" />
        <select className="form-select" style={{ width: 'auto' }} value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          {['All', ...CATEGORIES].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {view === 'timeline' ? (
        <div className="timeline">
          {filtered.map((e, i) => (
            <div key={e.id} className="timeline-item">
              <div className="timeline-dot" style={{ background: e.category === 'Salary' ? 'var(--accent)' : e.category === 'Rent' ? '#f59e0b' : 'var(--danger)' }} />
              <div className="timeline-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 16 }}>{CAT_ICONS[e.category]}</span>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>{e.description}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge badge-neutral">{e.category}</span>
                      <span className="badge badge-neutral">{e.paymentMode}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(e.date)}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 800, color: 'var(--danger)', fontSize: 15 }}>-{formatCurrency(e.amount)}</span>
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => { if (window.confirm('Delete this expense?')) deleteExpense(e.id); }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="empty-state"><div className="empty-icon">💸</div><div className="empty-title">No expenses found</div></div>}
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Payment</th><th style={{ textAlign: 'right' }}>Amount</th><th></th></tr></thead>
              <tbody>
                {filtered.map(e => (
                  <tr key={e.id}>
                    <td>{formatDate(e.date)}</td>
                    <td><span className="badge badge-neutral">{CAT_ICONS[e.category]} {e.category}</span></td>
                    <td>{e.description}</td>
                    <td>{e.paymentMode}</td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--danger)' }}>-{formatCurrency(e.amount)}</td>
                    <td>
                      <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => { if (window.confirm('Delete?')) deleteExpense(e.id); }}><Trash2 size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Add Expense</span>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Amount (₹) *</label>
                  <input type="number" className="form-input" value={form.amount} onChange={e => { setForm(p => ({ ...p, amount: e.target.value })); setErrors(p => ({ ...p, amount: '' })); }} placeholder="0" style={errors.amount ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.amount && <div className="form-error">{errors.amount}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input type="date" className="form-input" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Payment Mode</label>
                  <select className="form-select" value={form.paymentMode} onChange={e => setForm(p => ({ ...p, paymentMode: e.target.value }))}>
                    {['Cash', 'UPI', 'Bank Transfer', 'Card'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <input className="form-input" value={form.description} onChange={e => { setForm(p => ({ ...p, description: e.target.value })); setErrors(p => ({ ...p, description: '' })); }} placeholder="Brief description of this expense" style={errors.description ? { borderColor: 'var(--danger)' } : {}} />
                {errors.description && <div className="form-error">{errors.description}</div>}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleSave}><Plus size={14} /> Add Expense</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
