import { useRef, useEffect } from 'react';
import { TrendingUp, ShoppingBag, DollarSign, AlertTriangle, TrendingDown, Package, Users, Zap } from 'lucide-react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, ArcElement, BarElement, Filler
} from 'chart.js';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { mockWeeklySales, mockMonthlySales } from '../data/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement, Filler);

const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 12 } } } },
  scales: {
    x: { grid: { color: '#1e2d4a' }, ticks: { color: '#94a3b8' } },
    y: { grid: { color: '#1e2d4a' }, ticks: { color: '#94a3b8' } },
  },
};

export default function Dashboard() {
  const { orders, expenses, products, customers, getLowStockProducts, getTotalRevenue, getTotalProfit, getTodayOrders } = useApp();
  const lowStock = getLowStockProducts();
  const todayOrders = getTodayOrders();
  const totalRevenue = getTotalRevenue();
  const profit = getTotalProfit();

  const payTypes = { Cash: 0, UPI: 0, Card: 0, 'Bank Transfer': 0 };
  orders.forEach(o => { if (payTypes[o.payment] !== undefined) payTypes[o.payment] += o.total; });

  const weeklyData = {
    labels: mockWeeklySales.labels,
    datasets: [{
      label: 'Sales (₹)',
      data: mockWeeklySales.data,
      borderColor: '#6366f1',
      backgroundColor: 'rgba(99,102,241,0.12)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#6366f1',
      pointRadius: 4,
    }],
  };

  const monthlyData = {
    labels: mockMonthlySales.labels,
    datasets: [{
      label: 'Revenue (₹)',
      data: mockMonthlySales.data,
      backgroundColor: ['#6366f1','#8b5cf6','#ec4899','#f59e0b','#10b981','#06b6d4'],
      borderRadius: 6,
      borderSkipped: false,
    }],
  };

  const doughnutData = {
    labels: Object.keys(payTypes),
    datasets: [{
      data: Object.values(payTypes),
      backgroundColor: ['#10b981','#6366f1','#f59e0b','#06b6d4'],
      borderWidth: 0,
      hoverOffset: 6,
    }],
  };

  const expenseByCategory = {};
  expenses.forEach(e => { expenseByCategory[e.category] = (expenseByCategory[e.category] || 0) + e.amount; });

  const insights = [
    { icon: '📈', text: `Sales are up this week — strongest day: ${mockWeeklySales.labels[mockWeeklySales.data.indexOf(Math.max(...mockWeeklySales.data))]}` },
    { icon: '⚠️', text: lowStock.length > 0 ? `${lowStock.length} products need restocking — act before stockout` : 'Inventory levels are healthy across all products' },
    { icon: '💰', text: `Revenue this month is trending strong — estimated profit: ${formatCurrency(profit)}` },
    { icon: '👥', text: `${customers.filter(c => c.type === 'VIP').length} VIP customers driving ${Math.round((customers.filter(c => c.type === 'VIP').length / customers.length) * 100)}% of business` },
  ];

  const stats = [
    { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: '💵', accent: '#10b981', change: '+12.4% vs last month', up: true },
    { label: 'Total Orders', value: orders.length, icon: '📦', accent: '#6366f1', change: `${todayOrders.length} orders today`, up: true },
    { label: 'Net Profit', value: formatCurrency(profit), icon: '📊', accent: '#f59e0b', change: 'After COGS & expenses', up: profit > 0 },
    { label: 'Low Stock Alerts', value: lowStock.length, icon: '⚠️', accent: '#ef4444', change: `${products.length} total SKUs`, up: false },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · Manufacturing Overview
        </p>
      </div>

      {/* Insight banners */}
      {insights.slice(0, 2).map((ins, i) => (
        <div key={i} className="insight-banner">
          <span style={{ fontSize: 20 }}>{ins.icon}</span>
          <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{ins.text}</span>
          <Zap size={14} color="var(--accent)" style={{ marginLeft: 'auto', flexShrink: 0 }} />
        </div>
      ))}

      {/* Stat Cards */}
      <div className="stat-cards">
        {stats.map((s, i) => (
          <div key={i} className="stat-card" style={{ '--card-accent': s.accent }}>
            <div className="stat-icon" style={{ background: `${s.accent}22` }}>{s.icon}</div>
            <div className="stat-info">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-change ${s.up ? 'up' : 'down'}`}>{s.change}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16, marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Weekly Sales Trend</div><div className="card-subtitle">Revenue for current week</div></div>
          </div>
          <div className="chart-container" style={{ height: 220 }}>
            <Line data={weeklyData} options={{ ...chartDefaults, plugins: { ...chartDefaults.plugins, legend: { display: false } } }} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Payment Methods</div><div className="card-subtitle">Revenue by type</div></div>
          </div>
          <div className="chart-container" style={{ height: 180 }}>
            <Doughnut data={doughnutData} options={{ ...chartDefaults, scales: undefined, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 12, font: { size: 11 } } } } }} />
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Monthly Revenue</div><div className="card-subtitle">Last 6 months</div></div>
          </div>
          <div className="chart-container" style={{ height: 200 }}>
            <Bar data={monthlyData} options={{ ...chartDefaults, plugins: { ...chartDefaults.plugins, legend: { display: false } } }} />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Business Insights</div><div className="card-subtitle">AI-powered analysis</div></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {insights.map((ins, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', background: 'var(--bg-secondary)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{ins.icon}</span>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{ins.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low stock + Recent orders */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">⚠️ Low Stock Products</div></div>
            <span className="badge badge-danger">{lowStock.length}</span>
          </div>
          {lowStock.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px', fontSize: 13 }}>✅ All products well stocked</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lowStock.slice(0, 5).map(p => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--bg-secondary)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)' }}>
                  <AlertTriangle size={14} color="var(--danger)" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.category}</div>
                  </div>
                  <span className="badge badge-danger">{p.stock} {p.unit}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Recent Orders</div></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {orders.slice(0, 5).map(o => (
              <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--bg-secondary)', borderRadius: 8 }}>
                <div className="avatar" style={{ width: 30, height: 30, fontSize: 11 }}>{o.customerName.charAt(0)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.customerName}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{o.id}</div>
                </div>
                <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--success)' }}>{formatCurrency(o.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
