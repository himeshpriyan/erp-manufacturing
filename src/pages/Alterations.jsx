import { useState } from 'react';
import { Plus, X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

const STATUS_FLOW = { Pending: 'In Progress', 'In Progress': 'Completed' };
const STATUS_COLOR = { Pending: '#6366f1', 'In Progress': '#f59e0b', Completed: '#10b981' };
const STATUS_BG = { Pending: 'rgba(99,102,241,0.12)', 'In Progress': 'rgba(245,158,11,0.12)', Completed: 'rgba(16,185,129,0.12)' };

export default function Alterations() {
  const { alterations, addAlteration, updateAlterationStatus } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ customerName: '', phone: '', item: '', description: '', receivedDate: new Date().toISOString().split('T')[0], deliveryDate: '', charges: '', advance: '0' });
  const [errors, setErrors] = useState({});

  const grouped = {
    Pending: alterations.filter(a => a.status === 'Pending'),
    'In Progress': alterations.filter(a => a.status === 'In Progress'),
    Completed: alterations.filter(a => a.status === 'Completed'),
  };

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Name required';
    if (!form.item.trim()) e.item = 'Item required';
    if (!form.charges || isNaN(form.charges) || Number(form.charges) <= 0) e.charges = 'Valid charges required';
    if (!form.deliveryDate) e.deliveryDate = 'Delivery date required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    addAlteration({ ...form, charges: Number(form.charges), advance: Number(form.advance), status: 'Pending' });
    setShowModal(false);
    setForm({ customerName: '', phone: '', item: '', description: '', receivedDate: new Date().toISOString().split('T')[0], deliveryDate: '', charges: '', advance: '0' });
    setErrors({});
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Alterations & Services</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Track tailoring jobs and alteration status</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> New Job</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        {[
          { l: 'Pending', v: grouped.Pending.length, color: STATUS_COLOR.Pending },
          { l: 'In Progress', v: grouped['In Progress'].length, color: STATUS_COLOR['In Progress'] },
          { l: 'Completed', v: grouped.Completed.length, color: STATUS_COLOR.Completed },
          { l: 'Total Revenue', v: formatCurrency(alterations.reduce((s, a) => s + a.charges, 0)), color: 'var(--success)' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '14px 16px', borderTop: `2px solid ${s.color}` }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.l}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {Object.entries(grouped).map(([status, jobs]) => (
          <div key={status} className="kanban-col">
            <div className="kanban-col-header" style={{ color: STATUS_COLOR[status] }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: STATUS_COLOR[status] }} />
              {status}
              <span style={{ marginLeft: 'auto', background: STATUS_BG[status], color: STATUS_COLOR[status], fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>{jobs.length}</span>
            </div>

            {jobs.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px', fontSize: 12 }}>No jobs</div>
            ) : jobs.map(job => (
              <div key={job.id} className="kanban-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{job.id}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(job.receivedDate)}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{job.customerName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>✂️ {job.item}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>{job.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>CHARGES</div>
                    <div style={{ fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(job.charges)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>DELIVERY</div>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{formatDate(job.deliveryDate)}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, padding: '6px 10px', background: 'var(--bg-secondary)', borderRadius: 6 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Advance: <strong style={{ color: 'var(--text-primary)' }}>{formatCurrency(job.advance)}</strong></span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--danger)' }}>Due: {formatCurrency(job.charges - job.advance)}</span>
                </div>
                {STATUS_FLOW[status] && (
                  <button
                    className="btn btn-sm"
                    style={{ width: '100%', justifyContent: 'center', background: STATUS_BG[STATUS_FLOW[status]], color: STATUS_COLOR[STATUS_FLOW[status]], border: `1px solid ${STATUS_COLOR[STATUS_FLOW[status]]}40` }}
                    onClick={() => updateAlterationStatus(job.id, STATUS_FLOW[status])}
                  >
                    <ArrowRight size={13} /> Move to {STATUS_FLOW[status]}
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Add Job Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">New Alteration Job</span>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Customer Name *</label>
                  <input className="form-input" value={form.customerName} onChange={e => { setForm(p => ({ ...p, customerName: e.target.value })); setErrors(p => ({ ...p, customerName: '' })); }} placeholder="Customer name" style={errors.customerName ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.customerName && <div className="form-error">{errors.customerName}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="9XXXXXXXXX" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Item / Garment *</label>
                <input className="form-input" value={form.item} onChange={e => { setForm(p => ({ ...p, item: e.target.value })); setErrors(p => ({ ...p, item: '' })); }} placeholder="e.g. Silk Saree Blouse" style={errors.item ? { borderColor: 'var(--danger)' } : {}} />
                {errors.item && <div className="form-error">{errors.item}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Work Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Describe the alteration work..." style={{ minHeight: 60 }} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Received Date</label>
                  <input type="date" className="form-input" value={form.receivedDate} onChange={e => setForm(p => ({ ...p, receivedDate: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Delivery Date *</label>
                  <input type="date" className="form-input" value={form.deliveryDate} onChange={e => { setForm(p => ({ ...p, deliveryDate: e.target.value })); setErrors(p => ({ ...p, deliveryDate: '' })); }} style={errors.deliveryDate ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.deliveryDate && <div className="form-error">{errors.deliveryDate}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Charges (₹) *</label>
                  <input type="number" className="form-input" value={form.charges} onChange={e => { setForm(p => ({ ...p, charges: e.target.value })); setErrors(p => ({ ...p, charges: '' })); }} placeholder="0" style={errors.charges ? { borderColor: 'var(--danger)' } : {}} />
                  {errors.charges && <div className="form-error">{errors.charges}</div>}
                </div>
                <div className="form-group">
                  <label className="form-label">Advance Received (₹)</label>
                  <input type="number" className="form-input" value={form.advance} onChange={e => setForm(p => ({ ...p, advance: e.target.value }))} placeholder="0" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Create Job</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
