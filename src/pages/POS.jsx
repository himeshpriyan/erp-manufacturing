import { useState } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus, X, Printer, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, generateInvoiceNumber, getTodayString } from '../utils/helpers';

const CATEGORIES = ['All', 'Fabric', 'Saree', 'Readymade', 'Home Textile', 'Accessories'];

export default function POS() {
  const { products, customers, createOrder, orders } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [payment, setPayment] = useState('Cash');
  const [discount, setDiscount] = useState(0);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);

  const filtered = products.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    p.stock > 0
  );

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === product.id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map(i => i.productId === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, costPrice: product.costPrice, qty: 1, maxStock: product.stock }];
    });
  };

  const updateQty = (productId, delta) => {
    setCart(prev => prev.map(i => {
      if (i.productId !== productId) return i;
      const newQty = i.qty + delta;
      if (newQty <= 0) return null;
      if (newQty > i.maxStock) return i;
      return { ...i, qty: newQty };
    }).filter(Boolean));
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(i => i.productId !== productId));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = Math.min(discount, subtotal);
  const tax = Math.round((subtotal - discountAmt) * 0.09);
  const total = subtotal - discountAmt + tax;

  const customer = customers.find(c => c.id === selectedCustomer);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const invoiceId = generateInvoiceNumber(orders);
    const newOrder = createOrder({
      customerId: selectedCustomer || null,
      customerName: customer?.name || 'Walk-in Customer',
      items: cart,
      subtotal,
      discount: discountAmt,
      tax,
      total,
      payment,
    });
    setInvoice(newOrder);
    setCart([]);
    setSelectedCustomer('');
    setDiscount(0);
    setLoading(false);
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Point of Sale</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Select products and create invoices</p>
      </div>

      <div className="pos-layout">
        {/* Product panel */}
        <div className="pos-products">
          <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
            <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
              <Search size={15} color="var(--text-muted)" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
            </div>
            <select className="form-select" style={{ width: 'auto' }} value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="product-grid">
            {filtered.map(p => (
              <div key={p.id} className="product-card" onClick={() => addToCart(p)}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>🧵</div>
                <div className="product-card-name">{p.name}</div>
                <div className="product-card-price">{formatCurrency(p.price)}</div>
                <div className="product-card-stock">{p.stock} {p.unit}</div>
                <div style={{ marginTop: 8, padding: '4px 0', background: 'var(--accent)', borderRadius: 6, fontSize: 11, color: 'white', fontWeight: 700 }}>+ Add</div>
              </div>
            ))}
            {filtered.length === 0 && <div className="empty-state" style={{ gridColumn: '1/-1' }}><div className="empty-icon">🔍</div><div className="empty-title">No products found</div></div>}
          </div>
        </div>

        {/* Cart panel */}
        <div className="pos-cart">
          <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShoppingCart size={18} color="var(--accent)" />
            <span style={{ fontWeight: 700, fontSize: 15 }}>Cart</span>
            <span className="badge badge-accent">{cart.length}</span>
            {cart.length > 0 && <button onClick={() => setCart([])} className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto', color: 'var(--danger)' }}><Trash2 size={13} /></button>}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
            {cart.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">🛒</div><div className="empty-title">Cart is empty</div><div className="empty-desc">Click products to add</div></div>
            ) : (
              cart.map(item => (
                <div key={item.productId} className="cart-item">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{formatCurrency(item.price)}</div>
                  </div>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => updateQty(item.productId, -1)}><Minus size={12} /></button>
                    <span style={{ fontSize: 14, fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.productId, 1)}><Plus size={12} /></button>
                  </div>
                  <div style={{ minWidth: 60, textAlign: 'right', fontWeight: 700, fontSize: 13 }}>{formatCurrency(item.price * item.qty)}</div>
                  <button onClick={() => removeFromCart(item.productId)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}><X size={14} /></button>
                </div>
              ))
            )}
          </div>

          {/* Order summary */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
            <div className="form-group" style={{ marginBottom: 10 }}>
              <label className="form-label">Customer (Optional)</label>
              <select className="form-select" style={{ fontSize: 13 }} value={selectedCustomer} onChange={e => setSelectedCustomer(e.target.value)}>
                <option value="">Walk-in Customer</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 10 }}>
              <label className="form-label">Payment Method</label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['Cash', 'UPI', 'Card', 'Bank Transfer'].map(m => (
                  <button key={m} onClick={() => setPayment(m)} style={{ fontSize: 12, fontWeight: 600, padding: '6px 12px', borderRadius: 6, border: `1px solid ${payment === m ? 'var(--accent)' : 'var(--border)'}`, background: payment === m ? 'var(--accent-glow)' : 'var(--bg-input)', color: payment === m ? 'var(--accent-hover)' : 'var(--text-secondary)', cursor: 'pointer' }}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 12 }}>
              <label className="form-label">Discount (₹)</label>
              <input type="number" className="form-input" style={{ fontSize: 13 }} value={discount} onChange={e => setDiscount(Number(e.target.value))} min="0" max={subtotal} />
            </div>

            {/* Totals */}
            <div style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '12px', marginBottom: 12 }}>
              {[['Subtotal', formatCurrency(subtotal)], ['Discount', `-${formatCurrency(discountAmt)}`], ['GST (9%)', formatCurrency(tax)]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  <span>{l}</span><span>{v}</span>
                </div>
              ))}
              <div className="divider" style={{ margin: '8px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15, color: 'var(--text-white)' }}>
                <span>Total</span><span style={{ color: 'var(--success)' }}>{formatCurrency(total)}</span>
              </div>
            </div>

            <button className="btn btn-success" style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 14 }} onClick={handleCheckout} disabled={cart.length === 0 || loading}>
              {loading ? <><span className="spinner" style={{ width: 15, height: 15 }} /> Processing...</> : <><CheckCircle size={16} /> Confirm & Generate Invoice</>}
            </button>
          </div>
        </div>
      </div>

      {/* Invoice modal */}
      {invoice && (
        <div className="modal-overlay">
          <div className="modal modal-lg">
            <div className="modal-header" style={{ background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', borderRadius: '16px 16px 0 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle size={20} color="white" />
                <span className="modal-title" style={{ color: 'white' }}>Invoice Generated!</span>
              </div>
              <button onClick={() => setInvoice(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <div className="modal-body" id="invoice-print">
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-white)' }}>🏭 ZecSoft ERP</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Manufacturing & Textile · Tax Invoice</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
                <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>INVOICE NO</div><div style={{ fontWeight: 700 }}>{invoice.id}</div></div>
                <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>DATE</div><div style={{ fontWeight: 700 }}>{invoice.date}</div></div>
                <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>CUSTOMER</div><div style={{ fontWeight: 700 }}>{invoice.customerName}</div></div>
                <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>PAYMENT</div><div style={{ fontWeight: 700 }}>{invoice.payment}</div></div>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginBottom: 16 }}>
                <thead><tr style={{ background: 'var(--bg-secondary)' }}>
                  {['Item', 'Qty', 'Rate', 'Amount'].map(h => <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {invoice.items.map((item, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 12px' }}>{item.name}</td>
                      <td style={{ padding: '10px 12px' }}>{item.qty}</td>
                      <td style={{ padding: '10px 12px' }}>{formatCurrency(item.price)}</td>
                      <td style={{ padding: '10px 12px', fontWeight: 700 }}>{formatCurrency(item.price * item.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: 240 }}>
                  {[['Subtotal', formatCurrency(invoice.subtotal)], ['Discount', `-${formatCurrency(invoice.discount)}`], ['GST (9%)', formatCurrency(invoice.tax)]].map(([l, v]) => (
                    <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}><span>{l}</span><span>{v}</span></div>
                  ))}
                  <div className="divider" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 16, color: 'var(--success)' }}><span>TOTAL</span><span>{formatCurrency(invoice.total)}</span></div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setInvoice(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => window.print()}><Printer size={15} /> Print Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
