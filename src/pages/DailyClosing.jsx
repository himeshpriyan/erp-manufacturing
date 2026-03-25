import { useState } from 'react';
import { Printer, RefreshCw, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate, getTodayString } from '../utils/helpers';

export default function DailyClosing() {
  const { orders, expenses, products } = useApp();
  const [selectedDate, setSelectedDate] = useState(getTodayString());

  const dayOrders = orders.filter(o => o.date === selectedDate);
  const dayExpenses = expenses.filter(e => e.date === selectedDate);

  const totalSales = dayOrders.reduce((s, o) => s + o.total, 0);
  const totalExpenses = dayExpenses.reduce((s, e) => s + e.amount, 0);
  const cogs = dayOrders.reduce((s, o) => s + o.items.reduce((si, i) => si + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);
  const grossProfit = totalSales - cogs;
  const netProfit = grossProfit - totalExpenses;

  const paymentBreakdown = { Cash: 0, UPI: 0, Card: 0, 'Bank Transfer': 0 };
  dayOrders.forEach(o => { if (paymentBreakdown[o.payment] !== undefined) paymentBreakdown[o.payment] += o.total; });

  const isToday = selectedDate === getTodayString();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Daily Closing Report</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>End-of-day financial summary</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input type="date" className="form-input" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} style={{ width: 'auto' }} />
          <button className="btn btn-secondary" onClick={() => setSelectedDate(getTodayString())}><RefreshCw size={14} /> Today</button>
          <button className="btn btn-primary no-print" onClick={() => window.print()}><Printer size={14} /> Print Report</button>
        </div>
      </div>

      {/* Header Banner */}
      <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 16, padding: '20px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 32 }}>📊</div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--text-white)', marginBottom: 2 }}>
            {isToday ? "Today's Closing Report" : `Closing Report — ${formatDate(selectedDate)}`}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            {dayOrders.length} transactions · {dayExpenses.length} expenses recorded
          </div>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>NET PROFIT</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: netProfit >= 0 ? 'var(--success)' : 'var(--danger)' }}>{formatCurrency(netProfit)}</div>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { l: 'Total Sales', v: formatCurrency(totalSales), icon: '💵', color: '#10b981' },
          { l: 'COGS', v: formatCurrency(cogs), icon: '🏭', color: '#6366f1' },
          { l: 'Gross Profit', v: formatCurrency(grossProfit), icon: '📈', color: '#f59e0b' },
          { l: 'Total Expenses', v: formatCurrency(totalExpenses), icon: '💸', color: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '16px', textAlign: 'center', borderTop: `2px solid ${s.color}` }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{s.l}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Payment Breakdown */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">💳 Payment Breakdown</div>
          </div>
          {Object.entries(paymentBreakdown).map(([method, amount]) => (
            <div key={method} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                {method === 'Cash' ? '💵' : method === 'UPI' ? '📱' : method === 'Card' ? '💳' : '🏦'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{method}</div>
                <div className="progress-bar-wrap" style={{ marginTop: 4 }}>
                  <div className="progress-bar" style={{ width: totalSales > 0 ? `${(amount / totalSales) * 100}%` : '0%' }} />
                </div>
              </div>
              <div style={{ fontWeight: 700, color: amount > 0 ? 'var(--success)' : 'var(--text-muted)' }}>{formatCurrency(amount)}</div>
            </div>
          ))}
        </div>

        {/* P&L Summary */}
        <div className="card">
          <div className="card-header"><div className="card-title">📊 P&L Summary</div></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[['Revenue', totalSales, true], ['Cost of Goods', -cogs, false], ['Gross Profit', grossProfit, grossProfit >= 0], ['Expenses', -totalExpenses, false], ['Net Profit', netProfit, netProfit >= 0]].map(([l, v, pos], i) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', background: i === 4 ? (netProfit >= 0 ? 'var(--success-bg)' : 'var(--danger-bg)') : 'var(--bg-secondary)', borderRadius: 8, border: i === 4 ? `1px solid ${netProfit >= 0 ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}` : '1px solid var(--border)' }}>
                <span style={{ fontWeight: i === 4 ? 700 : 400, fontSize: i === 4 ? 14 : 13 }}>{l}</span>
                <span style={{ fontWeight: 700, color: pos ? 'var(--success)' : 'var(--danger)', fontSize: i === 4 ? 16 : 13 }}>{v < 0 ? '-' : ''}{formatCurrency(Math.abs(v))}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">🧾 Transactions ({dayOrders.length})</div>
          </div>
          {dayOrders.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24, fontSize: 13 }}>No transactions this day</div>
          ) : (
            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
              {dayOrders.map(o => (
                <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{o.customerName}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{o.id} · {o.payment}</div>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(o.total)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">💸 Expenses ({dayExpenses.length})</div>
          </div>
          {dayExpenses.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24, fontSize: 13 }}>No expenses this day</div>
          ) : (
            <div style={{ maxHeight: 300, overflowY: 'auto' }}>
              {dayExpenses.map(e => (
                <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{e.description}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{e.category} · {e.paymentMode}</div>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--danger)' }}>-{formatCurrency(e.amount)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
