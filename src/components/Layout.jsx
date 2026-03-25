import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, FileText, Package, Barcode,
  ShoppingBag, Users, Truck, DollarSign, Scissors, BarChart3,
  LogOut, Bell, Menu, X, MessageSquare, ChevronRight, Settings, Brain
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { section: 'OVERVIEW' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { section: 'SALES' },
  { to: '/pos', icon: ShoppingCart, label: 'POS / Billing' },
  { to: '/billing-history', icon: FileText, label: 'Billing History' },
  { section: 'STOCK' },
  { to: '/inventory', icon: Package, label: 'Inventory' },
  { to: '/barcode', icon: Barcode, label: 'Barcode Generator' },
  { to: '/purchases', icon: ShoppingBag, label: 'Purchases' },
  { section: 'CRM' },
  { to: '/customers', icon: Users, label: 'Customers' },
  { to: '/suppliers', icon: Truck, label: 'Suppliers' },
  { section: 'FINANCE' },
  { to: '/expenses', icon: DollarSign, label: 'Expenses' },
  { to: '/daily-closing', icon: BarChart3, label: 'Daily Closing' },
  { section: 'AI INTELLIGENCE' },
  { to: '/ai-insights', icon: Brain, label: 'AI Intelligence', ai: true },
  { section: 'SERVICES' },
  { to: '/alterations', icon: Scissors, label: 'Alterations' },
];

export default function Layout({ children }) {
  const { user, logout, notifications, getLowStockProducts } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const lowStock = getLowStockProducts();
  const alertCount = notifications.length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      <div className={`mobile-overlay ${sidebarOpen ? 'open' : ''}`} onClick={closeSidebar} />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">🏭</div>
          <div>
            <div className="logo-text">ZecSoft ERP</div>
            <div className="logo-sub">Manufacturing Edition</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item, i) => {
            if (item.section) return <div key={i} className="nav-section-label">{item.section}</div>;
            const Icon = item.icon;
            const isBadge = item.to === '/inventory' && lowStock.length > 0;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={closeSidebar}
              >
                <Icon className="nav-icon" size={18} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isBadge && <span className="nav-badge">{lowStock.length}</span>}
                {item.ai && <span style={{ fontSize: 9, fontWeight: 800, background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', color: 'white', padding: '2px 6px', borderRadius: 8, letterSpacing: '0.05em' }}>AI</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* User section */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 'var(--border-radius-sm)', background: 'var(--bg-card)', marginBottom: 6 }}>
            <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-white)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{user?.role}</div>
            </div>
          </div>
          <button className="nav-item" onClick={handleLogout} style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--danger)' }}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button className="hamburger" onClick={() => setSidebarOpen(p => !p)}>
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <div className="header-right">
            {/* Alerts */}
            <div style={{ position: 'relative' }}>
              <button className="btn btn-ghost btn-icon" onClick={() => setNotifOpen(p => !p)} style={{ position: 'relative' }}>
                <Bell size={18} />
                {alertCount > 0 && (
                  <span style={{ position: 'absolute', top: 4, right: 4, width: 16, height: 16, background: 'var(--danger)', borderRadius: '50%', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    {alertCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: 8, width: 320, background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)', zIndex: 200, maxHeight: 400, overflowY: 'auto' }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 13 }}>
                    Smart Alerts ({alertCount})
                  </div>
                  <div style={{ padding: '8px' }}>
                    {notifications.length === 0 ? (
                      <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>All good! No alerts.</div>
                    ) : notifications.map(n => (
                      <div key={n.id} className={`alert alert-${n.type}`} style={{ margin: 0, marginBottom: 4 }}>
                        <span style={{ fontSize: 12 }}>{n.message}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Role badge */}
            <span className={`badge ${user?.role === 'Admin' ? 'badge-warning' : 'badge-accent'}`}>
              {user?.role === 'Admin' ? '👑' : '👤'} {user?.role}
            </span>

            <div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
          </div>
        </header>

        {/* Page */}
        <main className="page-content" onClick={() => { setNotifOpen(false); }}>
          {children}
        </main>
      </div>
    </div>
  );
}
