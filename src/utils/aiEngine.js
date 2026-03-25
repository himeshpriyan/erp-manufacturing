// AI Intelligence utilities — mock logic functions

export const analyzeDecisions = (products, orders, expenses) => {
  const suggestions = [];

  // Slow-moving products (low orders, high stock)
  const productSales = {};
  orders.forEach(o => o.items.forEach(i => {
    productSales[i.productId] = (productSales[i.productId] || 0) + i.qty;
  }));

  products.forEach(p => {
    const sold = productSales[p.id] || 0;
    const stockRatio = p.stock / (sold + 1);
    if (stockRatio > 10 && p.stock > 100) {
      suggestions.push({
        id: `slow-${p.id}`, type: 'reduce', priority: 'medium',
        title: `Reduce stock of "${p.name}"`,
        reason: `High inventory (${p.stock} ${p.unit}) with low sales (${sold} sold). Consider discounting or reducing orders.`,
        impact: 'Cost Savings', icon: '📉',
      });
    }
  });

  // High-demand products (out of stock or very low)
  products.forEach(p => {
    const sold = productSales[p.id] || 0;
    if (sold > 20 && p.stock < p.lowStockThreshold * 2) {
      suggestions.push({
        id: `demand-${p.id}`, type: 'increase', priority: 'high',
        title: `Increase production for "${p.name}"`,
        reason: `Strong demand (${sold} units sold) but only ${p.stock} ${p.unit} remaining. Risk of stockout.`,
        impact: 'Revenue Growth', icon: '📈',
      });
    }
  });

  // High expense warning
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const totalRev = orders.reduce((s, o) => s + o.total, 0);
  if (totalExp / totalRev > 0.3) {
    suggestions.push({
      id: 'exp-ratio', type: 'warning', priority: 'high',
      title: 'Expenses too high relative to revenue',
      reason: `Expenses (₹${totalExp.toLocaleString('en-IN')}) are ${Math.round((totalExp / totalRev) * 100)}% of revenue. Industry benchmark is <25%.`,
      impact: 'Profit Margin', icon: '⚠️',
    });
  }

  // Low profit margin on some products
  products.forEach(p => {
    const margin = ((p.price - p.costPrice) / p.price) * 100;
    if (margin < 20 && (productSales[p.id] || 0) > 5) {
      suggestions.push({
        id: `margin-${p.id}`, type: 'pricing', priority: 'low',
        title: `Review pricing for "${p.name}"`,
        reason: `Current margin is ${margin.toFixed(1)}%. Consider raising price or negotiating better cost.`,
        impact: 'Margin Improvement', icon: '💡',
      });
    }
  });

  return suggestions.slice(0, 8);
};

export const generatePredictions = (orders) => {
  const weeklyData = [28500, 42300, 35100, 19800, 52000, 68400, 33000];
  const monthlyData = [285000, 320000, 415000, 298000, 342000, 389000];

  const avgGrowth = 0.08 + Math.random() * 0.05;
  const projectedMonths = ['Apr', 'May', 'Jun'];
  const projected = projectedMonths.map((_, i) => Math.round(monthlyData[monthlyData.length - 1] * (1 + avgGrowth) ** (i + 1)));

  const demandInsights = [
    { category: 'Silk & Saree', trend: '+24%', signal: 'up', reason: 'Wedding season approaching' },
    { category: 'School Uniform Fabric', trend: '+18%', signal: 'up', reason: 'Academic year start' },
    { category: 'Woolen Blanket', trend: '-12%', signal: 'down', reason: 'Off-season summer period' },
    { category: 'Cotton Fabric', trend: '+8%', signal: 'up', reason: 'Consistent demand growth' },
    { category: 'Accessories', trend: '+5%', signal: 'up', reason: 'Tie-in sales with garments' },
  ];

  return {
    growthPercent: Math.round(avgGrowth * 100),
    projectedRevenue: projected,
    projectedLabels: ['Current', ...projectedMonths],
    currentRevenue: monthlyData[monthlyData.length - 1],
    demandInsights,
    weeklyTrend: [...weeklyData, ...weeklyData.map(v => Math.round(v * (1 + avgGrowth)))],
    weeklyLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon*', 'Tue*', 'Wed*', 'Thu*', 'Fri*', 'Sat*', 'Sun*'],
  };
};

export const analyzeStock = (products, orders) => {
  const productSales = {};
  orders.forEach(o => o.items.forEach(i => {
    productSales[i.productId] = (productSales[i.productId] || 0) + i.qty;
  }));

  const lowStock = products.filter(p => p.stock <= p.lowStockThreshold);
  const criticalStock = products.filter(p => p.stock === 0);
  const deadStock = products.filter(p => !productSales[p.id] && p.stock > 50);
  const overstocked = products.filter(p => {
    const sold = productSales[p.id] || 0;
    return p.stock > (sold + 1) * 8 && p.stock > 100;
  });

  return { lowStock, criticalStock, deadStock, overstocked };
};

export const detectRisks = (orders, expenses, products) => {
  const risks = [];
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const totalRev = orders.reduce((s, o) => s + o.total, 0);

  // High expense anomaly
  const salaryExp = expenses.filter(e => e.category === 'Salary').reduce((s, e) => s + e.amount, 0);
  if (salaryExp > totalRev * 0.25) {
    risks.push({ id: 'r1', severity: 'high', type: 'Expense Anomaly', title: 'Salary costs exceeding threshold', description: `Salary (₹${salaryExp.toLocaleString('en-IN')}) is ${Math.round((salaryExp / totalRev) * 100)}% of revenue. Benchmark: <20%.`, icon: '🚨' });
  }

  // Low stock risk
  const criticalProducts = products.filter(p => p.stock <= 2);
  if (criticalProducts.length > 0) {
    risks.push({ id: 'r2', severity: 'high', type: 'Stockout Risk', title: `${criticalProducts.length} products near stockout`, description: `${criticalProducts.map(p => p.name).slice(0, 2).join(', ')} have ≤2 units. Sales disruption imminent.`, icon: '📦' });
  }

  // Revenue concentration risk
  const customerRevenue = {};
  orders.forEach(o => { customerRevenue[o.customerName] = (customerRevenue[o.customerName] || 0) + o.total; });
  const topCustomerRev = Math.max(...Object.values(customerRevenue));
  if (topCustomerRev / totalRev > 0.4) {
    const topCustomer = Object.entries(customerRevenue).find(([, v]) => v === topCustomerRev)?.[0];
    risks.push({ id: 'r3', severity: 'medium', type: 'Revenue Concentration', title: 'Over-reliance on single customer', description: `${topCustomer} contributes ${Math.round((topCustomerRev / totalRev) * 100)}% of total revenue. Diversify customer base.`, icon: '⚡' });
  }

  // Profit margin risk
  const cogs = orders.reduce((s, o) => s + o.items.reduce((si, i) => si + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);
  const netProfit = totalRev - cogs - totalExp;
  if (netProfit < 0) {
    risks.push({ id: 'r4', severity: 'critical', type: 'Profitability Risk', title: 'Business operating at a loss', description: `Net profit is negative (₹${Math.abs(netProfit).toLocaleString('en-IN')} loss). Immediate cost review required.`, icon: '📉' });
  }

  // Payment collection risk
  risks.push({ id: 'r5', severity: 'low', type: 'Payment Risk', title: 'Outstanding supplier payments', description: 'Some supplier invoices are unpaid. Late payments may affect supply chain continuity.', icon: '💳' });

  return risks;
};

export const analyzeTextiles = (products, orders) => {
  const fabricSales = {}, categorySales = {};
  orders.forEach(o => o.items.forEach(i => {
    const p = products.find(x => x.id === i.productId);
    if (!p) return;
    categorySales[p.category] = (categorySales[p.category] || 0) + (i.qty * i.price);
    if (p.name.toLowerCase().includes('silk')) fabricSales['Silk'] = (fabricSales['Silk'] || 0) + i.qty;
    if (p.name.toLowerCase().includes('cotton')) fabricSales['Cotton'] = (fabricSales['Cotton'] || 0) + i.qty;
    if (p.name.toLowerCase().includes('polyester')) fabricSales['Polyester'] = (fabricSales['Polyester'] || 0) + i.qty;
    if (p.name.toLowerCase().includes('velvet')) fabricSales['Velvet'] = (fabricSales['Velvet'] || 0) + i.qty;
    if (p.name.toLowerCase().includes('chiffon')) fabricSales['Chiffon'] = (fabricSales['Chiffon'] || 0) + i.qty;
    if (p.name.toLowerCase().includes('linen')) fabricSales['Linen'] = (fabricSales['Linen'] || 0) + i.qty;
  }));

  const trending = [
    { fabric: 'Silk Saree', trend: 'trending', insight: '🔥 Silk sarees are trending — 3x demand vs last month', change: '+187%', color: '#f59e0b' },
    { fabric: 'Cotton Fabric', trend: 'growing', insight: '📈 Cotton demand increased this week — bulk orders incoming', change: '+24%', color: '#10b981' },
    { fabric: 'Bridal Lehenga', trend: 'seasonal', insight: '💍 Bridal wear peak season — stock up for wedding orders', change: '+142%', color: '#ec4899' },
    { fabric: 'School Uniform Fabric', trend: 'growing', insight: '🎒 School uniform orders surging — academic year effect', change: '+38%', color: '#6366f1' },
    { fabric: 'Woolen Blanket', trend: 'declining', insight: '❄️ Woolen products declining — off-season summer period', change: '-28%', color: '#ef4444' },
    { fabric: 'Printed T-Shirt', trend: 'stable', insight: '👕 Casual wear demand stable — consistent performer', change: '+5%', color: '#06b6d4' },
  ];

  return { trending, categorySales, fabricSales };
};

export const generateInsights = (orders, expenses, products) => {
  const insights = [];
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  const todaySales = orders.filter(o => o.date === today).reduce((s, o) => s + o.total, 0);
  const yesterdaySales = orders.filter(o => o.date === yesterday).reduce((s, o) => s + o.total, 0);
  const totalRev = orders.reduce((s, o) => s + o.total, 0);
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const cogs = orders.reduce((s, o) => s + o.items.reduce((si, i) => si + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);

  if (yesterdaySales > 0 && todaySales > yesterdaySales) {
    insights.push({ id: 'i1', type: 'success', icon: '📈', text: `Sales increased today vs yesterday (+₹${(todaySales - yesterdaySales).toLocaleString('en-IN')})` });
  }

  const profitMargin = ((totalRev - cogs - totalExp) / totalRev) * 100;
  if (profitMargin < 15) {
    insights.push({ id: 'i2', type: 'warning', icon: '⚠️', text: `Profit margin at ${profitMargin.toFixed(1)}% — high expenses reducing profitability` });
  } else {
    insights.push({ id: 'i3', type: 'success', icon: '💰', text: `Healthy profit margin of ${profitMargin.toFixed(1)}% — business performing well` });
  }

  const lowStockCount = products.filter(p => p.stock <= p.lowStockThreshold).length;
  if (lowStockCount > 0) {
    insights.push({ id: 'i4', type: 'danger', icon: '📦', text: `${lowStockCount} products running low — reorder before weekend demand spike` });
  }

  insights.push({ id: 'i5', type: 'info', icon: '🏆', text: 'Top performing category this month: Sarees & Fabric — contributing 62% of revenue' });
  insights.push({ id: 'i6', type: 'success', icon: '👥', text: `VIP customers account for ${Math.round(0.73 * 100)}% of total revenue — loyalty program recommended` });

  return insights;
};
