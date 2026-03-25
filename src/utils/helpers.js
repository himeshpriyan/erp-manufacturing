// Utility helpers for ERP system

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '-';
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const generateId = (prefix) => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

export const generateBarcode = (productId) => {
  const base = '890' + productId.replace('P', '').padStart(4, '0');
  let sum = 0;
  for (let i = 0; i < base.length; i++) {
    sum += parseInt(base[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const check = (10 - (sum % 10)) % 10;
  return base + check + Math.floor(Math.random() * 100).toString().padStart(3, '0');
};

export const generateInvoiceNumber = (existingOrders) => {
  const year = new Date().getFullYear();
  const num = (existingOrders.length + 1).toString().padStart(3, '0');
  return `INV-${year}-${num}`;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  const errors = [];
  if (password.length < 6) errors.push('At least 6 characters');
  if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
  if (!/[0-9]/.test(password)) errors.push('At least one number');
  return errors;
};

export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

export const getStatusColor = (status) => {
  const map = {
    Completed: '#10b981',
    'In Progress': '#f59e0b',
    Pending: '#6366f1',
    Paid: '#10b981',
    Partial: '#f59e0b',
    VIP: '#f59e0b',
    Frequent: '#6366f1',
    Regular: '#64748b',
  };
  return map[status] || '#64748b';
};

export const getStatusBg = (status) => {
  const map = {
    Completed: '#064e3b',
    'In Progress': '#451a03',
    Pending: '#1e1b4b',
    Paid: '#064e3b',
    Partial: '#451a03',
    VIP: '#451a03',
    Frequent: '#1e1b4b',
    Regular: '#1e293b',
  };
  return map[status] || '#1e293b';
};

export const calculateProfit = (orders, expenses) => {
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const cogs = orders.reduce((sum, o) => {
    return sum + o.items.reduce((s, item) => s + (item.costPrice || item.price * 0.65) * item.qty, 0);
  }, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  return { revenue, cogs, totalExpenses, profit: revenue - cogs - totalExpenses };
};
