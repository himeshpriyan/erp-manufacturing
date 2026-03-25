import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import BillingHistory from './pages/BillingHistory';
import Inventory from './pages/Inventory';
import BarcodeGenerator from './pages/BarcodeGenerator';
import Purchases from './pages/Purchases';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Expenses from './pages/Expenses';
import Alterations from './pages/Alterations';
import DailyClosing from './pages/DailyClosing';
import AIInsights from './pages/AIInsights';

function AuthGate() {
  const { user } = useApp();
  const [page, setPage] = useState('login');

  if (!user) {
    return page === 'login'
      ? <Login onSwitchToSignup={() => setPage('signup')} />
      : <Signup onSwitchToLogin={() => setPage('login')} />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/pos" element={<POS />} />
        <Route path="/billing-history" element={<BillingHistory />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/barcode" element={<BarcodeGenerator />} />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/alterations" element={<Alterations />} />
        <Route path="/daily-closing" element={<DailyClosing />} />
        <Route path="/ai-insights" element={<AIInsights />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <ChatBot />
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AuthGate />
      </BrowserRouter>
    </AppProvider>
  );
}
