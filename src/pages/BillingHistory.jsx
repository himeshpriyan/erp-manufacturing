import { useState } from 'react';
import { Search, Eye, X, Filter, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

export default function BillingHistory() {
  const { orders } = useApp();
  const [search, setSearch] = useState('');
  const [filterPayment, setFilterPayment] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase());
    const matchPayment = filterPayment === 'All' || o.payment === filterPayment;
    const matchFrom = !dateFrom || o.date >= dateFrom;
    const matchTo = !dateTo || o.date <= dateTo;
    return matchSearch && matchPayment && matchFrom && matchTo;
  });

  const totalFiltered = filtered.reduce((s, o) => s + o.total, 0);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Billing History</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Ledger of all invoices and sales transactions</p>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Total Invoices', value: orders.length, accent: '#6366f1' },
          { label: 'Filtered Revenue', value: formatCurrency(totalFiltered), accent: '#10b981' },
          { label: 'Avg. Order Value', value: formatCurrency(orders.length ? orders.reduce((s,o) => s+o.total, 0) / orders.length : 0), accent: '#f59e0b' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '14px 16px', borderTop: `2px solid ${s.accent}` }}>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-white)', marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 16, padding: '16px' }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
            <Search size={15} color="var(--text-muted)" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by invoice # or customer..." />
          </div>
          <select className="form-select" style={{ width: 'auto' }} value={filterPayment} onChange={e => setFilterPayment(e.target.value)}>
            {['All', 'Cash', 'UPI', 'Card', 'Bank Transfer'].map(p => <option key={p}>{p}</option>)}
          </select>
          <input type="date" className="form-input" style={{ width: 'auto' }} value={dateFrom} onChange={e => setDateFrom(e.target.value)} />
          <input type="date" className="form-input" style={{ width: 'auto' }} value={dateTo} onChange={e => setDateTo(e.target.value)} />
          {(search || filterPayment !== 'All' || dateFrom || dateTo) && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setFilterPayment('All'); setDateFrom(''); setDateTo(''); }}>
              <X size={13} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr>
              <th>Invoice #</th><th>Customer</th><th>Date</th>
              <th>Items</th><th>Payment</th><th style={{ textAlign: 'right' }}>Total</th><th>Actions</th>
            </tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No invoices found</td></tr>
              ) : filtered.map(o => (
                <tr key={o.id}>
                  <td><span style={{ fontFamily: 'monospace', color: 'var(--accent)', fontWeight: 600 }}>{o.id}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{o.customerName.charAt(0)}</div>
                      <span>{o.customerName}</span>
                    </div>
                  </td>
                  <td>{formatDate(o.date)}</td>
                  <td><span className="badge badge-neutral">{o.items.length} items</span></td>
                  <td>
                    <span className={`badge ${o.payment === 'Cash' ? 'badge-success' : o.payment === 'UPI' ? 'badge-accent' : o.payment === 'Card' ? 'badge-warning' : 'badge-info'}`}>
                      {o.payment}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(o.total)}</td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={() => setSelectedOrder(o)}>
                      <Eye size={14} /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div style={{ display: 'none' }} className="mobile-cards">
        {filtered.map(o => (
          <div key={o.id} className="card" style={{ marginBottom: 10, cursor: 'pointer' }} onClick={() => setSelectedOrder(o)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontFamily: 'monospace', color: 'var(--accent)', fontWeight: 600, fontSize: 13 }}>{o.id}</span>
              <span style={{ fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(o.total)}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{o.customerName}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <span className="badge badge-neutral">{formatDate(o.date)}</span>
              <span className="badge badge-accent">{o.payment}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Invoice Detail Modal */}
      {selectedOrder && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header">
              <span className="modal-title">Invoice Detail — {selectedOrder.id}</span>
              <button onClick={() => setSelectedOrder(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
                {[['Customer', selectedOrder.customerName], ['Date', formatDate(selectedOrder.date)], ['Payment', selectedOrder.payment], ['Status', selectedOrder.status]].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>{l}</div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{v}</div>
                  </div>
                ))}
              </div>
              <table className="data-table" style={{ marginBottom: 16 }}>
                <thead><tr><th>Product</th><th>Qty</th><th>Rate</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
                <tbody>
                  {selectedOrder.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.qty}</td>
                      <td>{formatCurrency(item.price)}</td>
                      <td style={{ textAlign: 'right', fontWeight: 600 }}>{formatCurrency(item.price * item.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: 220 }}>
                  {[['Subtotal', formatCurrency(selectedOrder.subtotal)], ['Discount', `-${formatCurrency(selectedOrder.discount)}`], ['GST', formatCurrency(selectedOrder.tax)]].map(([l, v]) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}><span>{l}</span><span>{v}</span></div>
                  ))}
                  <div className="divider" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: 'var(--success)', fontSize: 15 }}><span>TOTAL</span><span>{formatCurrency(selectedOrder.total)}</span></div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => window.print()}><Printer size={14} /> Print</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
