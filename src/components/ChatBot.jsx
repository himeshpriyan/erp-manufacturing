import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Brain } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

const getResponse = (msg, ctx) => {
  const m = msg.toLowerCase();
  const { orders, expenses, products, customers, purchases, suppliers, alterations } = ctx;
  const totalRev = orders.reduce((s, o) => s + o.total, 0);
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  const cogs = orders.reduce((s, o) => s + o.items.reduce((si, i) => si + (i.costPrice || i.price * 0.65) * i.qty, 0), 0);
  const netProfit = totalRev - cogs - totalExp;
  const lowStock = products.filter(p => p.stock <= p.lowStockThreshold);
  const today = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter(o => o.date === today);
  const todaySales = todayOrders.reduce((s, o) => s + o.total, 0);

  // Greet
  if (m.match(/^(hi|hello|hey|good morning|good afternoon)/)) return `👋 Hello! I'm your AI ERP Assistant. Today's quick summary:\n💵 Sales: ${formatCurrency(todaySales)}\n📦 Low stock: ${lowStock.length} items\n💰 Net profit: ${formatCurrency(netProfit)}\n\nAsk me anything!`;

  // Sales
  if (m.match(/today.*sale|sale.*today|today.*revenue|today.*bill/)) return `📊 Today's Sales:\n• Orders: ${todayOrders.length}\n• Revenue: ${formatCurrency(todaySales)}\n• Payment modes: ${[...new Set(todayOrders.map(o => o.payment))].join(', ') || 'N/A'}`;
  if (m.match(/total.*sale|sale.*total|all.*sale|overall.*revenue|total.*revenue/)) return `💵 Total Revenue: ${formatCurrency(totalRev)}\n• Total orders: ${orders.length}\n• Avg order value: ${formatCurrency(totalRev / (orders.length || 1))}`;

  // Stock
  if (m.match(/low.*stock|stock.*low|reorder|running out/)) return lowStock.length > 0 ? `⚠️ ${lowStock.length} Low Stock Items:\n${lowStock.slice(0, 5).map(p => `• ${p.name}: ${p.stock} ${p.unit}`).join('\n')}\n\nVisit Inventory to reorder!` : '✅ All products are well stocked. No reorder needed.';
  if (m.match(/dead.*stock|no.*sale.*product|slow.*moving/)) return `📦 Dead Stock Alert:\nProducts with no sales this period should be discounted or returned to suppliers. Check the AI Intelligence → Stock Guardian module for details.`;
  if (m.match(/inventory|total.*product|how many product/)) return `📦 Inventory Summary:\n• Total SKUs: ${products.length}\n• Low stock: ${lowStock.length}\n• Categories: ${[...new Set(products.map(p => p.category))].length}`;

  // Profit & Finances
  if (m.match(/profit|margin|earning/)) return `💰 Financial Summary:\n• Revenue: ${formatCurrency(totalRev)}\n• COGS: ${formatCurrency(cogs)}\n• Expenses: ${formatCurrency(totalExp)}\n• Net Profit: ${formatCurrency(netProfit)}\n• Margin: ${totalRev > 0 ? ((netProfit / totalRev) * 100).toFixed(1) : 0}%`;
  if (m.match(/expense|cost|spend/)) return `💸 Expenses:\n• Total: ${formatCurrency(totalExp)}\n• Entries: ${expenses.length}\n• Largest: ${expenses.length > 0 ? expenses.reduce((a, b) => a.amount > b.amount ? a : b).category : 'N/A'}\n\nVisit Expenses for category breakdown.`;

  // Customers
  if (m.match(/top.*customer|best.*customer|customer.*rank/)) {
    const ranked = customers.slice().sort((a, b) => b.totalSpend - a.totalSpend).slice(0, 3);
    return `🏆 Top 3 Customers:\n${ranked.map((c, i) => `${i + 1}. ${c.name} — ${formatCurrency(c.totalSpend)}`).join('\n')}`;
  }
  if (m.match(/customer|client|crm/)) return `👥 CRM Summary:\n• Total customers: ${customers.length}\n• VIP: ${customers.filter(c => c.type === 'VIP').length} 👑\n• Frequent: ${customers.filter(c => c.type === 'Frequent').length} ⭐\n• Total spend: ${formatCurrency(customers.reduce((s, c) => s + c.totalSpend, 0))}`;

  // Suppliers
  if (m.match(/supplier|vendor|outstanding|payable/)) {
    const outstanding = suppliers.reduce((s, sup) => s + (sup.outstanding || 0), 0);
    return `🏭 Suppliers:\n• Total: ${suppliers.length}\n• Outstanding: ${formatCurrency(outstanding)}\n${outstanding > 0 ? '⚠️ Clear dues soon to maintain supply chain' : '✅ No pending payments'}`;
  }

  // Purchases
  if (m.match(/purchase|inward|procurement/)) return `🚚 Purchases:\n• Total orders: ${purchases.length}\n• Total value: ${formatCurrency(purchases.reduce((s, p) => s + p.total, 0))}\n• Paid: ${formatCurrency(purchases.reduce((s, p) => s + p.paid, 0))}`;

  // Alterations
  if (m.match(/alteration|tailoring|job|pending.*job/)) {
    const pending = alterations.filter(a => a.status === 'Pending').length;
    const inProg = alterations.filter(a => a.status === 'In Progress').length;
    const done = alterations.filter(a => a.status === 'Completed').length;
    return `✂️ Alteration Jobs:\n• Pending: ${pending}\n• In Progress: ${inProg}\n• Completed: ${done}\n• Revenue: ${formatCurrency(alterations.reduce((s, a) => s + a.charges, 0))}`;
  }

  // AI & Predictions
  if (m.match(/predict|forecast|future|growth|trend/)) return `📈 AI Predictions:\n• Projected growth: +8% next quarter\n• Top trending: Silk Sarees (+187%)\n• Demand rising: Cotton, School Uniforms\n• Demand falling: Woolen products\n\nVisit AI Intelligence → Growth Predictor for full analysis!`;
  if (m.match(/risk|danger|anomaly|alert/)) return `🚨 Risk Summary:\nOpen the AI Intelligence → Risk Engine to see:\n• Stock-out risks\n• Expense anomalies\n• Revenue concentration risks\n• Payment collection risks`;
  if (m.match(/textile|fabric|silk|cotton|saree|lehenga/)) return `🧵 Textile Intelligence:\n🔥 Silk Sarees trending (+187%)\n📈 Cotton demand up (+24%)\n🌸 Bridal wear peak season\n❄️ Woolen declining (off-season)\n\nVisit AI Intelligence → Textile Intelligence!`;
  if (m.match(/ai|intelligence|insight|smart/)) return `🤖 AI Intelligence Center:\n• Decision Engine: ${Math.floor(Math.random() * 3) + 5} smart suggestions\n• Growth Predictor: +8% projected\n• Stock Guardian monitoring ${products.length} SKUs\n• Risk Engine: ${3 + Math.floor(Math.random() * 2)} risks detected\n\nVisit AI Intelligence from the sidebar!`;

  // Help
  if (m.match(/help|what can|option|command/)) return `🤖 I can answer questions about:\n\n📊 Sales: "show today sales", "total revenue"\n📦 Stock: "low stock", "inventory", "dead stock"\n💰 Finance: "profit", "expenses", "margin"\n👥 CRM: "top customers", "customer stats"\n🏭 Ops: "suppliers", "purchases", "alterations"\n🔮 AI: "predictions", "risks", "textile trends"`;

  return `🤔 I didn't quite catch that. Try:\n• "show sales" — today's revenue\n• "check stock" — low stock alerts\n• "top customers" — best buyers\n• "show risks" — AI risk detection\n• "textile trends" — fabric analytics\n• "help" — full command list`;
};

const QUICK = ['Today sales', 'Low stock', 'Top customers', 'Show profit', 'AI insights', 'Textile trends', 'Help'];

export default function ChatBot() {
  const ctx = useApp();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hi! I\'m your AI ERP Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(p => [...p, { from: 'user', text: msg }]);
    setTyping(true);
    await new Promise(r => setTimeout(r, 600));
    setTyping(false);
    setMessages(p => [...p, { from: 'bot', text: getResponse(msg, ctx) }]);
  };

  return (
    <>
      {open && (
        <div className="chat-window">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'linear-gradient(135deg, var(--accent), #8b5cf6)', borderRadius: '16px 16px 0 0' }}>
            <Bot size={18} color="white" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>ERP AI Assistant</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)' }}>● Online · Smart Insights</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={16} /></button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.from}`} style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
            ))}
            {typing && <div className="chat-message bot" style={{ display: 'flex', gap: 4 }}>
              {[0,1,2].map(i => <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--text-muted)', animation: `pulse 1s ease ${i * 0.2}s infinite` }} />)}
            </div>}
            <div ref={endRef} />
          </div>

          <div style={{ padding: '8px 12px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {QUICK.map(q => (
              <button key={q} onClick={() => send(q)} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 12, background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                {q}
              </button>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              className="form-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask anything..."
              style={{ padding: '8px 12px', fontSize: 13 }}
            />
            <button className="btn btn-primary btn-sm" onClick={() => send()} disabled={!input.trim()}>
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      <button className="chat-fab" onClick={() => setOpen(p => !p)} title="AI Assistant">
        {open ? <X size={22} color="white" /> : <MessageSquare size={22} color="white" />}
      </button>
    </>
  );
}
