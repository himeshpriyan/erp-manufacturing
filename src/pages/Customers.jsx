import { useState } from 'react';
import { Plus, X, ShoppingBag, Star, TrendingUp, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function Customers() {
  const { customers, orders, addCustomer, getCustomerOrders } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [errors, setErrors] = useState({});

  const filtered = customers.filter(c =>
    (typeFilter === 'All' || c.type === typeFilter) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search))
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.phone.trim()) e.phone = 'Phone required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    addCustomer(form);
    setShowModal(false);
    setForm({ name: '', phone: '', email: '', address: '' });
    setErrors({});
  };

  const customerOrders = selectedCustomer ? getCustomerOrders(selectedCustomer.id) : [];

  const TYPE_BADGE = { VIP: 'badge-warning', Frequent: 'badge-accent', Regular: 'badge-neutral' };
  const TYPE_ICON = { VIP: '👑', Frequent: '⭐', Regular: '👤' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Customers (CRM)</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Manage customer relationships and purchase history</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Customer</button>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        {[
          { l: 'Total', v: customers.length, a: '#6366f1', icon: '👥' },
          { l: 'VIP', v: customers.filter(c => c.type === 'VIP').length, a: '#f59e0b', icon: '👑' },
          { l: 'Frequent', v: customers.filter(c => c.type === 'Frequent').length, a: '#8b5cf6', icon: '⭐' },
          { l: 'Total Revenue', v: formatCurrency(customers.reduce((s, c) => s + c.totalSpend, 0)), a: '#10b981', icon: '💰' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '14px 16px', borderTop: `2px solid ${s.a}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>{s.l}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: s.a }}>{s.v}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
          <Search size={15} color="var(--text-muted)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or phone..." />
        </div>
        {['All', 'VIP', 'Frequent', 'Regular'].map(t => (
          <button key={t} onClick={() => setTypeFilter(t)} className={`btn ${typeFilter === t ? 'btn-primary' : 'btn-secondary'} btn-sm`}>{t}</button>
        ))}
      </div>

      {/* Customer Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
        {filtered.map(c => (
          <div key={c.id} className="card" style={{ cursor: 'pointer', borderColor: selectedCustomer?.id === c.id ? 'var(--accent)' : 'var(--border)' }}
            onClick={() => setSelectedCustomer(c)}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div className="avatar" style={{ width: 44, height: 44, fontSize: 16, background: c.type === 'VIP' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, var(--accent), #8b5cf6)' }}>
                {c.name.charAt(0)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</div>
                  <span className={`badge ${TYPE_BADGE[c.type]}`}>{TYPE_ICON[c.type]} {c.type}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.phone}</div>
              </div>
            </div>
            <div className="divider" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOTAL SPEND</div>
                <div style={{ fontWeight: 700, color: 'var(--success)', fontSize: 14 }}>{formatCurrency(c.totalSpend)}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>ORDERS</div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{c.totalOrders}</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Joined {formatDate(c.joinDate)}</div>
          </div>
        ))}
      </div>

      {/* Customer Detail Drawer */}
      {selectedCustomer && (
        <div style={{ position: 'fixed', right: 0, top: 0, bottom: 0, width: 400, background: 'var(--bg-card)', borderLeft: '1px solid var(--border)', zIndex: 150, display: 'flex', flexDirection: 'column', animation: 'slideUp 0.2s ease' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{selectedCustomer.name}</div>
            <button onClick={() => setSelectedCustomer(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
          </div>
          <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <span className={`badge ${TYPE_BADGE[selectedCustomer.type]}`}>{TYPE_ICON[selectedCustomer.type]} {selectedCustomer.type}</span>
            </div>
            {[['📞 Phone', selectedCustomer.phone], ['📧 Email', selectedCustomer.email || '-'], ['📍 Address', selectedCustomer.address || '-'], ['📅 Since', formatDate(selectedCustomer.joinDate)]].map(([l, v]) => (
              <div key={l} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', minWidth: 80 }}>{l}</span>
                <span style={{ fontSize: 13 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16, marginBottom: 16 }}>
              <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--success)' }}>{formatCurrency(selectedCustomer.totalSpend)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Spend</div>
              </div>
              <div style={{ background: 'var(--bg-secondary)', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent)' }}>{selectedCustomer.totalOrders}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Orders</div>
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Purchase History</div>
            {customerOrders.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24, fontSize: 13 }}>No orders yet</div>
            ) : customerOrders.map(o => (
              <div key={o.id} style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '12px', marginBottom: 8, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--accent)' }}>{o.id}</span>
                  <span style={{ fontWeight: 700, color: 'var(--success)', fontSize: 13 }}>{formatCurrency(o.total)}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(o.date)} · {o.payment} · {o.items.length} items</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Add New Customer</span>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              {[['Name *', 'name', 'text', 'Customer name'], ['Phone *', 'phone', 'tel', '9XXXXXXXXX'], ['Email', 'email', 'email', 'email@example.com'], ['Address', 'address', 'text', 'City, State']].map(([label, key, type, ph]) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" type={type} placeholder={ph} value={form[key]} onChange={e => { setForm(p => ({ ...p, [key]: e.target.value })); setErrors(p => ({ ...p, [key]: '' })); }} style={errors[key] ? { borderColor: 'var(--danger)' } : {}} />
                  {errors[key] && <div className="form-error">{errors[key]}</div>}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>Add Customer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
