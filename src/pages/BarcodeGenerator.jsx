import { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import JsBarcode from 'jsbarcode';
import { useApp } from '../context/AppContext';

const BarcodeDisplay = ({ value, productName }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && value) {
      try {
        JsBarcode(ref.current, value, { format: 'CODE128', width: 2, height: 80, displayValue: true, fontSize: 12, margin: 8, background: '#ffffff', lineColor: '#000000' });
      } catch (e) {}
    }
  }, [value]);
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ background: 'white', display: 'inline-block', padding: '20px 32px', borderRadius: 12, marginBottom: 12 }}>
        <svg ref={ref} />
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'monospace', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{productName}</div>
    </div>
  );
};

export default function BarcodeGenerator() {
  const { products } = useApp();
  const [selectedId, setSelectedId] = useState(products[0]?.id || '');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.barcode?.includes(search));
  const selected = products.find(p => p.id === selectedId);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Barcode Generator</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>View and print product barcodes</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 16 }}>
        {/* Product list */}
        <div className="card" style={{ padding: '16px' }}>
          <div className="card-title" style={{ marginBottom: 12 }}>Select Product</div>
          <div className="search-bar" style={{ marginBottom: 12 }}>
            <Search size={14} color="var(--text-muted)" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 500, overflowY: 'auto' }}>
            {filteredProducts.map(p => (
              <button key={p.id} onClick={() => setSelectedId(p.id)} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8,
                border: `1px solid ${selectedId === p.id ? 'var(--accent)' : 'var(--border)'}`,
                background: selectedId === p.id ? 'var(--accent-glow)' : 'var(--bg-secondary)',
                cursor: 'pointer', textAlign: 'left', transition: 'var(--transition)'
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: selectedId === p.id ? 'var(--accent-hover)' : 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{p.barcode?.slice(0, 10)}…</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Barcode display */}
        <div className="card">
          {selected ? (
            <div>
              <div className="card-header">
                <div><div className="card-title">Barcode Preview</div><div className="card-subtitle">{selected.category} · {selected.id}</div></div>
                <button className="btn btn-primary" onClick={() => window.print()}>🖨️ Print Barcode</button>
              </div>

              <div style={{ padding: '32px', background: 'var(--bg-secondary)', borderRadius: 12, marginBottom: 20 }}>
                <BarcodeDisplay value={selected.barcode} productName={selected.name} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {[['Product ID', selected.id], ['Category', selected.category], ['Stock', `${selected.stock} ${selected.unit}`], ['Barcode', selected.barcode], ['Selling Price', `₹${selected.price}`], ['Status', selected.stock > selected.lowStockThreshold ? 'In Stock' : 'Low Stock']].map(([l, v]) => (
                  <div key={l} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>{l}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, fontFamily: l === 'Barcode' ? 'monospace' : 'inherit', fontSize: l === 'Barcode' ? 11 : 13 }}>{v}</div>
                  </div>
                ))}
              </div>

              <div className="alert alert-info" style={{ marginTop: 16 }}>
                💡 Click <strong>Print Barcode</strong> to print. Place multiple prints on product labels.
              </div>
            </div>
          ) : (
            <div className="empty-state"><div className="empty-icon">📊</div><div className="empty-title">Select a product</div><div className="empty-desc">Choose a product from the list to view its barcode</div></div>
          )}
        </div>
      </div>
    </div>
  );
}
