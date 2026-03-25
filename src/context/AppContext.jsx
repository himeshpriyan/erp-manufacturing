import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  mockProducts, mockCustomers, mockOrders, mockExpenses,
  mockSuppliers, mockPurchases, mockAlterations
} from '../data/mockData';
import { generateId, generateInvoiceNumber, generateBarcode, getTodayString } from '../utils/helpers';

const AppContext = createContext(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 'U001', name: 'Admin User', email: 'admin@erp.com', password: 'Admin123', role: 'Admin' },
    { id: 'U002', name: 'Staff Member', email: 'staff@erp.com', password: 'Staff123', role: 'Staff' },
  ]);

  const [products, setProducts] = useState(mockProducts);
  const [customers, setCustomers] = useState(mockCustomers);
  const [orders, setOrders] = useState(mockOrders);
  const [expenses, setExpenses] = useState(mockExpenses);
  const [suppliers, setSuppliers] = useState(mockSuppliers);
  const [purchases, setPurchases] = useState(mockPurchases);
  const [alterations, setAlterations] = useState(mockAlterations);
  const [notifications, setNotifications] = useState([]);

  // Compute alerts
  useEffect(() => {
    const alerts = [];
    products.forEach(p => {
      if (p.stock <= p.lowStockThreshold) {
        alerts.push({ id: `stock-${p.id}`, type: 'warning', message: `Low stock: ${p.name} (${p.stock} ${p.unit} left)` });
      }
    });
    const totalExpThisMonth = expenses
      .filter(e => e.date.startsWith(new Date().toISOString().slice(0, 7)))
      .reduce((s, e) => s + e.amount, 0);
    if (totalExpThisMonth > 100000) {
      alerts.push({ id: 'highexp', type: 'danger', message: `High expenses this month: ₹${totalExpThisMonth.toLocaleString('en-IN')}` });
    }
    setNotifications(alerts);
  }, [products, expenses]);

  // AUTH
  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { success: true }; }
    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password, role) => {
    if (users.find(u => u.email === email)) return { success: false, error: 'Email already registered' };
    const newUser = { id: generateId('U'), name, email, password, role };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  // PRODUCTS
  const addProduct = (product) => {
    const id = generateId('P');
    const barcode = generateBarcode(id);
    const newP = { ...product, id, barcode };
    setProducts(prev => [...prev, newP]);
    return newP;
  };

  const updateProduct = (id, updates) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // ORDERS / BILLING
  const createOrder = (orderData) => {
    const id = generateInvoiceNumber(orders);
    const newOrder = {
      ...orderData,
      id,
      date: getTodayString(),
      status: 'Completed',
    };
    setOrders(prev => [newOrder, ...prev]);

    // Update stock
    orderData.items.forEach(item => {
      setProducts(prev => prev.map(p =>
        p.id === item.productId ? { ...p, stock: Math.max(0, p.stock - item.qty) } : p
      ));
    });

    // Update customer stats
    if (orderData.customerId) {
      setCustomers(prev => prev.map(c =>
        c.id === orderData.customerId
          ? { ...c, totalSpend: c.totalSpend + newOrder.total, totalOrders: c.totalOrders + 1,
              type: c.totalSpend + newOrder.total > 50000 ? 'VIP' : c.totalOrders + 1 >= 8 ? 'Frequent' : c.type }
          : c
      ));
    }
    return newOrder;
  };

  // EXPENSES
  const addExpense = (expense) => {
    const newExp = { ...expense, id: generateId('EXP') };
    setExpenses(prev => [newExp, ...prev]);
    return newExp;
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // CUSTOMERS
  const addCustomer = (customer) => {
    const newC = { ...customer, id: generateId('C'), totalSpend: 0, totalOrders: 0, type: 'Regular', joinDate: getTodayString() };
    setCustomers(prev => [...prev, newC]);
    return newC;
  };

  // SUPPLIERS
  const addSupplier = (supplier) => {
    const newS = { ...supplier, id: generateId('S'), totalPurchased: 0, outstanding: 0, lastPayment: getTodayString() };
    setSuppliers(prev => [...prev, newS]);
    return newS;
  };

  const addSupplierPayment = (supplierId, amount) => {
    setSuppliers(prev => prev.map(s =>
      s.id === supplierId
        ? { ...s, outstanding: Math.max(0, s.outstanding - amount), lastPayment: getTodayString() }
        : s
    ));
  };

  // PURCHASES
  const addPurchase = (purchase) => {
    const newP = { ...purchase, id: generateId('PO') };
    setPurchases(prev => [newP, ...prev]);
    // Update supplier outstanding
    if (purchase.supplierId && purchase.total > purchase.paid) {
      setSuppliers(prev => prev.map(s =>
        s.id === purchase.supplierId
          ? { ...s, totalPurchased: s.totalPurchased + purchase.total, outstanding: s.outstanding + (purchase.total - purchase.paid) }
          : s
      ));
    }
    // Update stock
    purchase.items.forEach(item => {
      if (item.productId) {
        setProducts(prev => prev.map(p =>
          p.id === item.productId ? { ...p, stock: p.stock + item.qty } : p
        ));
      }
    });
    return newP;
  };

  // ALTERATIONS
  const addAlteration = (alt) => {
    const newA = { ...alt, id: generateId('ALT') };
    setAlterations(prev => [newA, ...prev]);
    return newA;
  };

  const updateAlterationStatus = (id, status) => {
    setAlterations(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  // COMPUTED VALUES
  const getTodayOrders = () => orders.filter(o => o.date === getTodayString());
  const getTodaySales = () => getTodayOrders().reduce((s, o) => s + o.total, 0);
  const getTodayExpenses = () => expenses.filter(e => e.date === getTodayString()).reduce((s, e) => s + e.amount, 0);
  const getLowStockProducts = () => products.filter(p => p.stock <= p.lowStockThreshold);
  const getTotalRevenue = () => orders.reduce((s, o) => s + o.total, 0);
  const getTotalProfit = () => {
    const revenue = getTotalRevenue();
    const cogs = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);
    const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
    return revenue - cogs - totalExp;
  };

  const getCustomerOrders = (customerId) => orders.filter(o => o.customerId === customerId);

  const value = {
    user, login, signup, logout,
    products, addProduct, updateProduct, deleteProduct,
    customers, addCustomer,
    orders, createOrder,
    expenses, addExpense, deleteExpense,
    suppliers, addSupplier, addSupplierPayment,
    purchases, addPurchase,
    alterations, addAlteration, updateAlterationStatus,
    notifications,
    getTodayOrders, getTodaySales, getTodayExpenses,
    getLowStockProducts, getTotalRevenue, getTotalProfit,
    getCustomerOrders,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
