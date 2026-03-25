import { useState, useMemo } from 'react';
import { Line, Bar, Radar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, RadialLinearScale, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import {
  Brain, TrendingUp, Shield, Lightbulb, AlertTriangle, Scissors,
  GitBranch, Zap, ArrowRight, ChevronRight, RefreshCw, Target,
  Activity, Eye, BarChart2, Package, Star
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';
import {
  analyzeDecisions, generatePredictions, analyzeStock,
  detectRisks, analyzeTextiles, generateInsights
} from '../utils/aiEngine';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, RadialLinearScale, ArcElement, Title, Tooltip, Legend, Filler);

const chartOpts = (title) => ({
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } }, title: title ? { display: false } : undefined },
  scales: { x: { grid: { color: '#1e2d4a' }, ticks: { color: '#94a3b8', font: { size: 10 } } }, y: { grid: { color: '#1e2d4a' }, ticks: { color: '#94a3b8', font: { size: 10 } } } },
});

const TABS = [
  { id: 'decisions', label: 'Decision Engine', icon: Brain, color: '#6366f1' },
  { id: 'growth', label: 'Growth Predictor', icon: TrendingUp, color: '#10b981' },
  { id: 'stock', label: 'Stock Guardian', icon: Shield, color: '#f59e0b' },
  { id: 'insights', label: 'Insight Generator', icon: Lightbulb, color: '#ec4899' },
  { id: 'risks', label: 'Risk Engine', icon: AlertTriangle, color: '#ef4444' },
  { id: 'textile', label: 'Textile Intelligence', icon: Scissors, color: '#8b5cf6' },
  { id: 'workflow', label: 'Workflow Manager', icon: GitBranch, color: '#06b6d4' },
];

// ── DECISION ENGINE ──────────────────────────────────────
function DecisionEngine({ products, orders, expenses }) {
  const suggestions = useMemo(() => analyzeDecisions(products, orders, expenses), []);
  const PRIORITY = { high: { label: 'High Priority', cls: 'badge-danger' }, medium: { label: 'Medium', cls: 'badge-warning' }, low: { label: 'Low', cls: 'badge-neutral' } };
  const TYPE_COLOR = { reduce: '#ef4444', increase: '#10b981', warning: '#f59e0b', pricing: '#6366f1' };

  return (
    <div>
      <div className="insight-banner" style={{ marginBottom: 20 }}>
        <Brain size={20} color="var(--accent)" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>Smart Decision Engine</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Analyzing {products.length} products, {orders.length} orders, and {expenses.length} expenses to generate actionable recommendations.</div>
        </div>
        <span className="badge badge-accent" style={{ marginLeft: 'auto' }}>{suggestions.length} insights</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
        {suggestions.map(s => (
          <div key={s.id} className="card" style={{ borderLeft: `3px solid ${TYPE_COLOR[s.type]}`, padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ fontSize: 24, lineHeight: 1 }}>{s.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span className={`badge ${PRIORITY[s.priority].cls}`}>{PRIORITY[s.priority].label}</span>
                  <span className="badge badge-neutral">{s.impact}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6, color: 'var(--text-white)' }}>{s.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.reason}</div>
                <button className="btn btn-sm" style={{ marginTop: 10, background: `${TYPE_COLOR[s.type]}22`, color: TYPE_COLOR[s.type], border: `1px solid ${TYPE_COLOR[s.type]}44` }}>
                  <ArrowRight size={12} /> Take Action
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {suggestions.length === 0 && (
        <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">All operations optimal</div><div className="empty-desc">No critical decisions needed at this time</div></div>
      )}
    </div>
  );
}

// ── GROWTH PREDICTOR ──────────────────────────────────────
function GrowthPredictor({ orders }) {
  const data = useMemo(() => generatePredictions(orders), []);

  const projChart = {
    labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr*', 'May*', 'Jun*'],
    datasets: [
      { label: 'Actual', data: [285000, 320000, 415000, 298000, 342000, 389000, null, null, null], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.08)', fill: true, tension: 0.4, pointRadius: 4 },
      { label: 'Projected', data: [null, null, null, null, null, 389000, ...data.projectedRevenue], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', fill: true, tension: 0.4, borderDash: [5, 5], pointRadius: 4 },
    ],
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { l: 'Projected Growth', v: `+${data.growthPercent}%`, icon: '📈', color: '#10b981' },
          { l: 'Next Month Revenue', v: formatCurrency(data.projectedRevenue[0]), icon: '💰', color: '#6366f1' },
          { l: 'Q2 Forecast', v: formatCurrency(data.projectedRevenue.reduce((s, v) => s + v, 0)), icon: '🎯', color: '#f59e0b' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '16px', textAlign: 'center', borderTop: `2px solid ${s.color}` }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header"><div className="card-title">📊 Revenue Projection (Actual vs Forecast)</div><span className="badge badge-success">AI Predicted</span></div>
        <div style={{ height: 240 }}>
          <Line data={projChart} options={{ ...chartOpts(), plugins: { legend: { labels: { color: '#94a3b8' } } } }} />
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">🔮 Product Demand Forecast</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {data.demandInsights.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: i < data.demandInsights.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: d.signal === 'up' ? 'var(--success-bg)' : 'var(--danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                {d.signal === 'up' ? '📈' : '📉'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{d.category}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{d.reason}</div>
              </div>
              <span style={{ fontWeight: 800, fontSize: 15, color: d.signal === 'up' ? 'var(--success)' : 'var(--danger)' }}>{d.trend}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── STOCK GUARDIAN ──────────────────────────────────────
function StockGuardian({ products, orders }) {
  const { lowStock, criticalStock, deadStock, overstocked } = useMemo(() => analyzeStock(products, orders), []);

  const sections = [
    { title: '🚨 Critical Stock (≤2 units)', items: criticalStock, badge: 'badge-danger', color: '#ef4444' },
    { title: '⚠️ Low Stock Alert', items: lowStock.filter(p => p.stock > 2), badge: 'badge-warning', color: '#f59e0b' },
    { title: '💀 Dead Stock (No Sales)', items: deadStock, badge: 'badge-neutral', color: '#64748b' },
    { title: '📦 Overstocked Products', items: overstocked, badge: 'badge-info', color: '#06b6d4' },
  ];

  const stockChart = {
    labels: products.slice(0, 10).map(p => p.name.split(' ')[0] + '...'),
    datasets: [{
      label: 'Stock Level',
      data: products.slice(0, 10).map(p => p.stock),
      backgroundColor: products.slice(0, 10).map(p => p.stock <= p.lowStockThreshold ? '#ef4444' : p.stock <= p.lowStockThreshold * 2 ? '#f59e0b' : '#10b981'),
      borderRadius: 4,
    }],
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
        {[['Critical', criticalStock.length, '#ef4444'], ['Low Stock', lowStock.length, '#f59e0b'], ['Dead Stock', deadStock.length, '#64748b'], ['Overstocked', overstocked.length, '#06b6d4']].map(([l, v, c]) => (
          <div key={l} className="card" style={{ padding: '14px', textAlign: 'center', borderTop: `2px solid ${c}` }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: c, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header"><div className="card-title">📊 Stock Health Overview</div><span className="badge badge-accent">Top 10 Products</span></div>
        <div style={{ height: 200 }}>
          <Bar data={stockChart} options={{ ...chartOpts(), plugins: { legend: { display: false } } }} />
        </div>
      </div>

      {sections.map((sec, si) => sec.items.length > 0 && (
        <div key={si} className="card" style={{ marginBottom: 14, borderTop: `2px solid ${sec.color}` }}>
          <div className="card-header">
            <div className="card-title" style={{ color: sec.color }}>{sec.title}</div>
            <span className={`badge ${sec.badge}`}>{sec.items.length}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {sec.items.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: 'var(--bg-secondary)', borderRadius: 8 }}>
                <span style={{ flex: 1, fontWeight: 600, fontSize: 13 }}>{p.name}</span>
                <span className="badge badge-neutral">{p.category}</span>
                <span style={{ fontWeight: 700, color: sec.color }}>{p.stock} {p.unit}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── INSIGHT GENERATOR ──────────────────────────────────────
function InsightGenerator({ orders, expenses, products }) {
  const [refreshKey, setRefreshKey] = useState(0);
  const insights = useMemo(() => generateInsights(orders, expenses, products), [refreshKey]);

  const COLOR = { success: '#10b981', warning: '#f59e0b', danger: '#ef4444', info: '#6366f1' };
  const BG = { success: 'var(--success-bg)', warning: 'var(--warning-bg)', danger: 'var(--danger-bg)', info: 'var(--accent-glow)' };
  const BORDER = { success: 'rgba(16,185,129,0.3)', warning: 'rgba(245,158,11,0.3)', danger: 'rgba(239,68,68,0.3)', info: 'rgba(99,102,241,0.3)' };

  const totalRev = orders.reduce((s, o) => s + o.total, 0);
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const cogs = orders.reduce((s, o) => s + o.items.reduce((si, i) => si + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);
  const netProfit = totalRev - cogs - totalExp;
  const margin = totalRev > 0 ? ((netProfit / totalRev) * 100).toFixed(1) : 0;

  const radData = {
    labels: ['Revenue', 'Profit Margin', 'Stock Health', 'Customer Retention', 'Order Volume', 'Expense Control'],
    datasets: [{
      label: 'Business Health Score',
      data: [78, Math.max(0, Math.min(100, Number(margin) * 3)), 65, 82, 74, Math.max(0, 100 - (totalExp / totalRev) * 100)],
      backgroundColor: 'rgba(99,102,241,0.2)',
      borderColor: '#6366f1',
      pointBackgroundColor: '#6366f1',
    }],
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ fontWeight: 700, color: 'var(--text-white)' }}>Auto-Generated Business Insights</div>
        <button className="btn btn-secondary btn-sm" onClick={() => setRefreshKey(k => k + 1)}><RefreshCw size={13} /> Refresh</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, marginBottom: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {insights.map(ins => (
            <div key={ins.id} style={{ display: 'flex', gap: 12, padding: '14px 16px', background: BG[ins.type], border: `1px solid ${BORDER[ins.type]}`, borderRadius: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 18, lineHeight: 1 }}>{ins.icon}</span>
              <span style={{ fontSize: 13, color: COLOR[ins.type], fontWeight: 500, lineHeight: 1.5 }}>{ins.text}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>Business Health Radar</div>
          <div style={{ height: 220 }}>
            <Radar data={radData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { grid: { color: '#1e2d4a' }, ticks: { color: '#64748b', backdropColor: 'transparent', font: { size: 9 } }, pointLabels: { color: '#94a3b8', font: { size: 10 } } } } }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'Overall Health Score', value: '74/100', sub: 'Good · Room for improvement', color: '#f59e0b', icon: '💪' },
          { label: 'Net Profit Margin', value: `${margin}%`, sub: margin > 20 ? 'Excellent performance' : 'Below target — review costs', color: netProfit > 0 ? '#10b981' : '#ef4444', icon: '📊' },
          { label: 'Revenue Growth Rate', value: '+8.4%', sub: 'Month-over-month trend', color: '#6366f1', icon: '🚀' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: '16px', borderTop: `2px solid ${s.color}` }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── RISK ENGINE ──────────────────────────────────────
function RiskEngine({ orders, expenses, products }) {
  const risks = useMemo(() => detectRisks(orders, expenses, products), []);
  const SEV = {
    critical: { color: '#ef4444', bg: 'var(--danger-bg)', border: 'rgba(239,68,68,0.3)', label: 'CRITICAL' },
    high: { color: '#f59e0b', bg: 'var(--warning-bg)', border: 'rgba(245,158,11,0.3)', label: 'HIGH' },
    medium: { color: '#6366f1', bg: 'var(--accent-glow)', border: 'rgba(99,102,241,0.3)', label: 'MEDIUM' },
    low: { color: '#10b981', bg: 'var(--success-bg)', border: 'rgba(16,185,129,0.3)', label: 'LOW' },
  };
  const riskScore = risks.reduce((s, r) => s + ({ critical: 25, high: 15, medium: 8, low: 3 }[r.severity] || 0), 0);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
        {[['critical', '#ef4444'], ['high', '#f59e0b'], ['medium', '#6366f1'], ['low', '#10b981']].map(([sev, color]) => (
          <div key={sev} className="card" style={{ padding: '14px', textAlign: 'center', borderTop: `2px solid ${color}` }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{sev}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color, marginTop: 4 }}>{risks.filter(r => r.severity === sev).length}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 16, marginBottom: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {risks.map(r => {
            const s = SEV[r.severity];
            return (
              <div key={r.id} style={{ padding: '14px 16px', background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 20 }}>{r.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color: s.color, background: `${s.color}22`, padding: '2px 8px', borderRadius: 10 }}>{s.label}</span>
                      <span className="badge badge-neutral" style={{ fontSize: 10 }}>{r.type}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-white)', marginBottom: 4 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.description}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="card" style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '24px' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>RISK SCORE</div>
          <div style={{ width: 100, height: 100, borderRadius: '50%', border: `6px solid ${riskScore > 40 ? '#ef4444' : riskScore > 20 ? '#f59e0b' : '#10b981'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: riskScore > 40 ? '#ef4444' : riskScore > 20 ? '#f59e0b' : '#10b981' }}>{riskScore}</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: riskScore > 40 ? '#ef4444' : riskScore > 20 ? '#f59e0b' : '#10b981' }}>
            {riskScore > 40 ? 'High Risk' : riskScore > 20 ? 'Medium Risk' : 'Low Risk'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{risks.length} risks detected</div>
        </div>
      </div>
    </div>
  );
}

// ── TEXTILE INTELLIGENCE ──────────────────────────────────────
function TextileIntelligence({ products, orders }) {
  const { trending, categorySales } = useMemo(() => analyzeTextiles(products, orders), []);

  const catChart = {
    labels: Object.keys(categorySales).length > 0 ? Object.keys(categorySales) : ['Fabric', 'Saree', 'Readymade', 'Home Textile', 'Accessories'],
    datasets: [{
      data: Object.values(categorySales).length > 0 ? Object.values(categorySales) : [45, 28, 15, 8, 4],
      backgroundColor: ['#6366f1', '#f59e0b', '#10b981', '#06b6d4', '#ec4899'],
      borderWidth: 0,
    }],
  };

  return (
    <div>
      <div className="insight-banner" style={{ marginBottom: 20 }}>
        <Scissors size={18} color="var(--accent)" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>Textile Intelligence Module</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>AI-powered fabric trend analysis and demand forecasting specific to textile manufacturing</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16, marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>📊 Fabric & Product Trends</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {trending.map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '14px 16px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, transition: 'var(--transition)' }} onMouseEnter={e => e.currentTarget.style.borderColor = t.color} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `${t.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${t.color}44` }}>
                  <span style={{ fontSize: 18 }}>{t.trend === 'trending' ? '🔥' : t.trend === 'growing' ? '📈' : t.trend === 'seasonal' ? '🌸' : t.trend === 'declining' ? '📉' : '📊'}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{t.fabric}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{t.insight.split(' ').slice(1).join(' ')}</div>
                </div>
                <span style={{ fontWeight: 800, fontSize: 14, color: t.color, flexShrink: 0 }}>{t.change}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom: 14 }}>Category Share</div>
          <div style={{ height: 200 }}>
            <Doughnut data={catChart} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 }, padding: 8 } } } }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { icon: '🌸', title: 'Wedding Season Alert', desc: 'Silk sarees and bridal lehengas demand to rise 3x in next 45 days. Pre-stock recommended.', color: '#ec4899' },
          { icon: '🎒', title: 'Academic Season', desc: 'School uniform fabric orders surging. Bulk procurement from Gujarat suppliers advised.', color: '#6366f1' },
          { icon: '☀️', title: 'Summer Transition', desc: 'Switch focus to cotton and linen products. Reduce woolen inventory before off-season.', color: '#f59e0b' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ borderTop: `2px solid ${c.color}`, padding: '16px' }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── WORKFLOW MANAGER ──────────────────────────────────────
function WorkflowManager({ orders, products, purchases, expenses }) {
  const steps = [
    { id: 'purchase', icon: '🚚', label: 'Purchase / Inward', sub: `${purchases.length} purchase orders`, color: '#6366f1', status: 'active' },
    { id: 'inventory', icon: '📦', label: 'Inventory Update', sub: `${products.length} SKUs tracked`, color: '#f59e0b', status: 'active' },
    { id: 'production', icon: '🏭', label: 'Production / Tailoring', sub: 'Alteration jobs tracked', color: '#8b5cf6', status: 'active' },
    { id: 'sales', icon: '🛒', label: 'Sales / POS', sub: `${orders.length} orders completed`, color: '#10b981', status: 'active' },
    { id: 'finance', icon: '💰', label: 'Finance / Expenses', sub: `${expenses.length} expense entries`, color: '#ec4899', status: 'active' },
    { id: 'report', icon: '📊', label: 'Daily Closing Report', sub: 'Auto P&L computation', color: '#06b6d4', status: 'active' },
  ];

  const automations = [
    { trigger: 'POS Sale Completed', action: 'Inventory stock auto-decremented', status: 'active', icon: '⚡' },
    { trigger: 'Purchase Entry Added', action: 'Supplier outstanding balance updated', status: 'active', icon: '⚡' },
    { trigger: 'Stock Below Threshold', action: 'Smart alert generated + notification sent', status: 'active', icon: '⚡' },
    { trigger: 'Customer Makes 3rd Purchase', action: 'Customer badge upgraded to Frequent', status: 'active', icon: '⚡' },
    { trigger: 'Customer Spend > ₹50,000', action: 'Customer upgraded to VIP status', status: 'active', icon: '⚡' },
    { trigger: 'Alteration Job Status Changed', action: 'Job card moves to next Kanban column', status: 'active', icon: '⚡' },
  ];

  return (
    <div>
      <div className="insight-banner" style={{ marginBottom: 20 }}>
        <GitBranch size={18} color="var(--accent)" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 13 }}>Smart Workflow Manager</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Visual business workflow with automated data propagation across all ERP modules</div>
        </div>
        <span className="badge badge-success" style={{ marginLeft: 'auto' }}>All Active</span>
      </div>

      {/* Visual Flow */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-title" style={{ marginBottom: 16 }}>🔄 Business Process Flow</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
          {steps.map((step, i) => (
            <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: 0, flexShrink: 0 }}>
              <div style={{ textAlign: 'center', padding: '0 8px' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${step.color}22`, border: `2px solid ${step.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, margin: '0 auto 8px', position: 'relative' }}>
                  {step.icon}
                  <div style={{ position: 'absolute', top: -4, right: -4, width: 14, height: 14, borderRadius: '50%', background: '#10b981', border: '2px solid var(--bg-card)' }} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, color: step.color, whiteSpace: 'nowrap' }}>{step.label}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', whiteSpace: 'nowrap', maxWidth: 90 }}>{step.sub}</div>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight size={20} color="var(--border-light)" style={{ flexShrink: 0 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Automation Rules */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">⚡ Active Automation Rules</div>
          <span className="badge badge-success">{automations.length} Active</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {automations.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: 'var(--bg-secondary)', borderRadius: 8, border: '1px solid var(--border)', alignItems: 'center' }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{a.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>TRIGGER</div>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.trigger}</div>
              </div>
              <ArrowRight size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>ACTION</div>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.action}</div>
              </div>
              <span className="badge badge-success" style={{ flexShrink: 0, fontSize: 10 }}>✓ Running</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MAIN AI PAGE ──────────────────────────────────────
export default function AIInsights() {
  const { products, orders, expenses, purchases } = useApp();
  const [activeTab, setActiveTab] = useState('decisions');

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Brain size={18} color="white" />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-white)' }}>AI Intelligence Center</h1>
          <span className="badge badge-accent">7 Modules</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
          Smart insights, predictions, and automation powered by your live ERP data
        </p>
      </div>

      {/* Tab Nav */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {TABS.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: 'flex', alignItems: 'center', gap: 7, padding: '8px 14px',
              borderRadius: 8, border: `1px solid ${active ? tab.color : 'var(--border)'}`,
              background: active ? `${tab.color}22` : 'var(--bg-card)',
              color: active ? tab.color : 'var(--text-secondary)',
              cursor: 'pointer', whiteSpace: 'nowrap', fontWeight: 600, fontSize: 12,
              transition: 'var(--transition)',
            }}>
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'decisions' && <DecisionEngine products={products} orders={orders} expenses={expenses} />}
      {activeTab === 'growth' && <GrowthPredictor orders={orders} />}
      {activeTab === 'stock' && <StockGuardian products={products} orders={orders} />}
      {activeTab === 'insights' && <InsightGenerator orders={orders} expenses={expenses} products={products} />}
      {activeTab === 'risks' && <RiskEngine orders={orders} expenses={expenses} products={products} />}
      {activeTab === 'textile' && <TextileIntelligence products={products} orders={orders} />}
      {activeTab === 'workflow' && <WorkflowManager orders={orders} products={products} purchases={purchases} expenses={expenses} />}
    </div>
  );
}
