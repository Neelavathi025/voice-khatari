import React, { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowDownRight, ArrowUpRight, AudioLines,
  Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, CreditCard, Download, FileText, Filter, Headphones,
  Home, IndianRupee, Languages, LayoutDashboard, LogOut, Menu, Mic,
  Mic2, MoreHorizontal, Plus, Search, Settings, ShieldCheck, ShoppingBag,
  Sparkles, TrendingDown, TrendingUp, Users, Wallet, Wifi, WifiOff, X, XCircle
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip,
  XAxis, YAxis, BarChart, Bar
} from "recharts";
import { usePwa } from "./pwa.js";
import {
  addCustomerRecord,
  initializeLedger,
  isTransactionToday,
  loadLedgerData,
  recordTransactionInDb
} from "./db.js";

const chartData = [
  { day: "Mon", credit: 1800, payments: 1200 },
  { day: "Tue", credit: 2400, payments: 1500 },
  { day: "Wed", credit: 1600, payments: 2100 },
  { day: "Thu", credit: 3200, payments: 1800 },
  { day: "Fri", credit: 2600, payments: 2300 },
  { day: "Sat", credit: 3900, payments: 2700 },
  { day: "Sun", credit: 3400, payments: 2100 }
];

const money = (value) => "₹" + Number(value).toLocaleString("en-IN");
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "voice", label: "Voice Khata", icon: Mic2 },
  { id: "customers", label: "Customers", icon: Users },
  { id: "transactions", label: "Transactions", icon: CreditCard },
  { id: "insights", label: "Insights", icon: Activity }
];

function App() {
  const [page, setPage] = useState("dashboard");
  const [mobileNav, setMobileNav] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [dbReady, setDbReady] = useState(false);
  const [toast, setToast] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  };

  const { isOnline, offlineReady, canInstall, promptInstall } = usePwa(notify);

  useEffect(() => {
    let active = true;
    initializeLedger()
      .then((data) => {
        if (!active) return;
        setCustomers(data.customers);
        setTransactions(data.transactions);
        setDbReady(true);
      })
      .catch((error) => {
        console.error("Failed to initialize local database:", error);
        if (active) notify("Could not load local khata storage.");
      });
    return () => {
      active = false;
    };
  }, []);

  const addTransaction = async (entry) => {
    try {
      const { transaction, updatedCustomer } = await recordTransactionInDb(entry);
      const data = await loadLedgerData();
      setCustomers(data.customers);
      setTransactions(data.transactions);
      notify(`${transaction.type} of ${money(transaction.amount)} saved locally for ${updatedCustomer.name}`);
      setPage("transactions");
    } catch (error) {
      notify(error?.message || "Could not save transaction.");
    }
  };

  const addCustomer = async (customerInput) => {
    try {
      await addCustomerRecord(customerInput);
      const data = await loadLedgerData();
      setCustomers(data.customers);
      setTransactions(data.transactions);
      notify("Customer saved to local khata.");
    } catch (error) {
      notify(error?.message || "Could not save customer.");
    }
  };

  const pageTitle = navItems.find(n => n.id === page)?.label || "Dashboard";

  return (
    <div className="app-shell">
      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><AudioLines size={23} strokeWidth={2.4} /></div>
          <div><div className="brand-name">Voice <span>ಖಾತರಿ</span></div><div className="brand-caption">YOUR TRUSTED KHATA</div></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button>
        </div>

        <div className="shop-switcher">
          <div className="shop-avatar"><ShoppingBag size={18}/></div>
          <div className="shop-details"><strong>Neel's Kirana Store</strong><span>Store account</span></div>
          <ChevronDown size={16} className="muted-icon"/>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => { setPage(id); setMobileNav(false); setSelectedCustomer(null); }}>
              <Icon size={19}/><span>{label}</span>
              {id === "voice" && <span className="nav-new">AI</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={17}/></div>
            <strong>Need a hand?</strong>
            <p>We're here to help you get started.</p>
            <button onClick={() => notify("Help centre will be available soon.")}>Visit help centre <ArrowUpRight size={13}/></button>
          </div>
          <button className="nav-item utility-item" onClick={() => notify("Settings are coming soon.")}><Settings size={18}/>Settings</button>
          <div className="profile-row">
            <div className="profile-avatar">NS</div>
            <div className="profile-info"><strong>Shop Owner</strong><span>Free demo account</span></div>
            <MoreHorizontal size={19} className="muted-icon"/>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={21}/></button>
            <div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{pageTitle}</strong></div>
          </div>
          <div className="topbar-actions">
            {canInstall && (
              <button className="install-app-btn" onClick={promptInstall} title="Install Voice ಖಾತರಿ on this device">
                <Download size={14}/><span>Install App</span>
              </button>
            )}
            <div
              className={`pwa-status-pill ${isOnline ? "online" : "offline"}`}
              title={isOnline ? (offlineReady ? "App cached and ready for offline use" : "Connected") : "Offline mode active"}
            >
              {isOnline ? <Wifi size={13}/> : <WifiOff size={13}/>}
              <span>{isOnline ? (offlineReady ? "Offline Ready" : "Online") : "Offline Mode"}</span>
            </div>
            <div className="today-pill"><CalendarDays size={15}/> <span>Tuesday, 24 November 2026</span></div>
            <button className="icon-button notification-button" onClick={() => notify("You're all caught up!") } aria-label="Notifications"><Bell size={19}/><i/></button>
            <div className="top-avatar">NS</div>
          </div>
        </header>

        <div className="page-content">
          {page === "dashboard" && <Dashboard customers={customers} transactions={transactions} onNavigate={setPage} onVoice={() => setPage("voice")} />}
          {page === "voice" && <VoicePage customers={customers} onAdd={addTransaction} notify={notify}/>}
          {page === "customers" && <CustomersPage customers={customers} onAddCustomer={addCustomer} onSelect={setSelectedCustomer}/>}
          {page === "transactions" && <TransactionsPage transactions={transactions}/>}
          {page === "insights" && <InsightsPage transactions={transactions} customers={customers}/>}
          {selectedCustomer && page === "customers" && <CustomerModal customer={selectedCustomer} transactions={transactions} onClose={() => setSelectedCustomer(null)}/>}
        </div>
        <footer className="footer"><span>© 2026 Voice ಖಾತರಿ</span><span><ShieldCheck size={13}/> Your records, your control.</span><span className="demo-label">{dbReady ? "LOCAL KHATA" : "LOADING..."}</span></footer>
      </main>
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function PageIntro({ eyebrow, title, description, action }) {
  return <div className="page-intro"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

function StatCard({ label, value, change, icon: Icon, tone, note }) {
  return <div className="stat-card">
    <div className="stat-top"><span>{label}</span><div className={`stat-icon ${tone}`}><Icon size={19}/></div></div>
    <div className="stat-value">{value}</div>
    <div className="stat-foot"><span className="stat-change"><TrendingUp size={13}/>{change}</span><span>{note}</span></div>
  </div>;
}

function Dashboard({ customers, transactions, onNavigate, onVoice }) {
  const totalOutstanding = customers.reduce((sum, c) => sum + c.balance, 0);
  const todayCredit = transactions.filter(t => t.type === "Credit" && isTransactionToday(t)).reduce((sum, t) => sum + t.amount, 0);
  const todayPayments = transactions.filter(t => t.type === "Payment" && isTransactionToday(t)).reduce((sum, t) => sum + t.amount, 0);
  return <>
    <PageIntro eyebrow="TUESDAY, 24 NOVEMBER 2026" title="Good evening, Shop Owner 👋" description="Here's what's happening at your store today." action={<button className="button button-primary" onClick={onVoice}><Mic size={17}/> Start voice entry</button>}/>
    <div className="welcome-strip"><div className="welcome-icon"><Sparkles size={20}/></div><div><strong>Your shop. Your voice. Your trusted khata.</strong><span>Keep your daily ledger up to date with a simple conversation.</span></div><button onClick={onVoice}>Try Voice Khata <ArrowUpRight size={15}/></button></div>
    <div className="section-heading"><div><h2>Today's overview</h2><p>A quick look at your store's activity</p></div><button className="text-button" onClick={() => onNavigate("insights")}>View insights <ArrowUpRight size={15}/></button></div>
    <div className="stats-grid">
      <StatCard label="Today's credit given" value={money(todayCredit)} change="+12.8%" note="vs. yesterday" icon={ArrowUpRight} tone="green"/>
      <StatCard label="Today's payments" value={money(todayPayments)} change="+8.2%" note="vs. yesterday" icon={ArrowDownLeft} tone="blue"/>
      <StatCard label="Total outstanding" value={money(totalOutstanding)} change="5.4%" note="from last week" icon={Wallet} tone="orange"/>
      <StatCard label="Total customers" value={customers.length.toString()} change="+2" note="this month" icon={Users} tone="purple"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel activity-panel">
        <div className="panel-heading"><div><h3>Weekly activity</h3><p>Credit vs. payments this week</p></div><button className="select-button" onClick={() => onNavigate("insights")}>This week <ChevronDown size={14}/></button></div>
        <div className="chart-legend"><span><i className="legend-dot credit-dot"/> Credit given</span><span><i className="legend-dot payment-dot"/> Payments received</span></div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top: 8,right: 8,left: -18,bottom: 0}}><defs><linearGradient id="creditFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2b8b68" stopOpacity={0.18}/><stop offset="95%" stopColor="#2b8b68" stopOpacity={0}/></linearGradient><linearGradient id="paymentFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8da9d8" stopOpacity={0.18}/><stop offset="95%" stopColor="#8da9d8" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf0ed" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:"#8a948e",fontSize:12}} dy={9}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#8a948e",fontSize:11}} tickFormatter={v => v >= 1000 ? `${v/1000}k` : v}/><Tooltip formatter={(v) => money(v)} contentStyle={{border:"1px solid #e9eee9",borderRadius:12,fontSize:12}}/><Area type="monotone" dataKey="credit" name="Credit" stroke="#27835f" strokeWidth={2.5} fill="url(#creditFill)"/><Area type="monotone" dataKey="payments" name="Payments" stroke="#8da9d8" strokeWidth={2.5} fill="url(#paymentFill)"/></AreaChart></ResponsiveContainer></div>
      </section>
      <section className="panel quick-panel">
        <div className="panel-heading"><div><h3>Quick actions</h3><p>Get things done faster</p></div></div>
        <button className="quick-action" onClick={onVoice}><span className="quick-icon quick-green"><Mic2 size={19}/></span><span><strong>Add voice transaction</strong><small>Speak to update your khata</small></span><ChevronRight size={17}/></button>
        <button className="quick-action" onClick={() => onNavigate("customers")}><span className="quick-icon quick-purple"><Users size={19}/></span><span><strong>View customers</strong><small>Check balances and history</small></span><ChevronRight size={17}/></button>
        <button className="quick-action" onClick={() => onNavigate("transactions")}><span className="quick-icon quick-blue"><FileText size={19}/></span><span><strong>All transactions</strong><small>Review your ledger entries</small></span><ChevronRight size={17}/></button>
      </section>
    </div>
    <div className="dashboard-grid bottom-grid">
      <section className="panel">
        <div className="panel-heading"><div><h3>Recent transactions</h3><p>Your latest ledger activity</p></div><button className="text-button" onClick={() => onNavigate("transactions")}>View all <ArrowUpRight size={14}/></button></div>
        <TransactionTable transactions={transactions.slice(0,5)}/>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h3>Customers to follow up</h3><p>Customers with pending balances</p></div><button className="text-button" onClick={() => onNavigate("customers")}>View all</button></div>
        <div className="follow-list">{[...customers].filter(c => c.balance > 0).sort((a,b) => b.balance-a.balance).slice(0,4).map(c => <div className="follow-row" key={c.id}><Avatar customer={c}/><div className="follow-name"><strong>{c.name}</strong><small>{c.last}</small></div><strong className="follow-balance">{money(c.balance)}</strong></div>)}</div>
      </section>
    </div>
  </>;
}

function VoicePage({ customers, onAdd, notify }) {
  const [language, setLanguage] = useState("Kannada");
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [customerId, setCustomerId] = useState("C001");
  const [amount, setAmount] = useState("430");
  const [type, setType] = useState("Credit");
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (customers.length > 0 && !customers.some((c) => c.id === customerId)) {
      setCustomerId(customers[0].id);
    }
  }, [customers, customerId]);

  const startListening = () => {
    if (listening) { setListening(false); return; }
    setListening(true);
    setTranscript("");
    notify("Demo microphone activated. Gnani connection is not configured yet.");
    window.setTimeout(() => {
      setListening(false);
      setTranscript("Ramesh ge 430 rupaayi saala haaku");
      setShowPreview(true);
    }, 1800);
  };

  const submit = () => {
    if (!amount || Number(amount) <= 0) { notify("Please enter a valid amount."); return; }
    onAdd({ customerId, amount, type, method: "Voice entry (demo)" });
    setShowPreview(false);
    setTranscript("");
  };

  return <>
    <PageIntro eyebrow="YOUR VOICE-POWERED LEDGER" title="Voice Khata" description="Just speak naturally. Your khata stays up to date." action={<div className="secure-pill"><ShieldCheck size={15}/> Private & secure</div>}/>
    <div className="voice-layout">
      <section className="panel voice-main-panel">
        <div className="voice-language-row"><div><span className="eyebrow">CHOOSE YOUR LANGUAGE</span><p>Speak in the language you're comfortable with.</p></div><div className="language-select"><Languages size={16}/><select value={language} onChange={e => setLanguage(e.target.value)}><option>Kannada</option><option>Hindi</option><option>English</option></select><ChevronDown size={14}/></div></div>
        <div className={`voice-orb-area ${listening ? "is-listening" : ""}`}>
          <div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-ring ring-three"/>
          <button className={`mic-orb ${listening ? "mic-active" : ""}`} onClick={startListening} aria-label={listening ? "Stop listening" : "Start listening"}><Mic size={37}/></button>
          <div className="voice-status">{listening ? "Listening to you..." : "Tap the mic to speak"}</div>
          <div className="voice-substatus">{listening ? "Speak clearly in a natural voice" : "I'm ready when you are"}</div>
        </div>
        <div className="voice-tip"><Sparkles size={16}/><span>Try saying: <strong>“Ramesh ge 500 rupaayi saala haaku”</strong></span></div>
        <div className="transcript-box"><div className="transcript-heading"><span>YOUR SPEECH</span><span className="live-indicator"><i/> {listening ? "LISTENING" : "TRANSCRIPT"}</span></div><p className={transcript ? "transcript-text" : "transcript-placeholder"}>{transcript || "Your words will appear here when you speak..."}</p></div>
      </section>
      <aside className="voice-side">
        <div className="panel how-panel"><div className="panel-heading"><div><h3>How it works</h3><p>Three simple steps</p></div><Sparkles size={18} className="green-icon"/></div><div className="steps"><div className="step"><span>1</span><div><strong>Speak naturally</strong><small>Tell me about a credit or payment.</small></div></div><div className="step"><span>2</span><div><strong>Review the details</strong><small>I'll show you what I understood.</small></div></div><div className="step"><span>3</span><div><strong>Confirm and save</strong><small>Your ledger updates securely.</small></div></div></div></div>
        <div className="panel preview-panel"><div className="panel-heading"><div><h3>Transaction preview</h3><p>Review before adding to khata</p></div><span className="preview-tag">DEMO</span></div>
          {showPreview ? <div className="preview-content"><div className="preview-field"><label>CUSTOMER</label><select value={customerId} onChange={e => setCustomerId(e.target.value)}>{customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div><div className="preview-field"><label>TRANSACTION TYPE</label><div className="type-switch"><button className={type === "Credit" ? "selected" : ""} onClick={() => setType("Credit")}>Credit</button><button className={type === "Payment" ? "selected" : ""} onClick={() => setType("Payment")}>Payment</button></div></div><div className="preview-field"><label>AMOUNT (₹)</label><input type="number" min="1" value={amount} onChange={e => setAmount(e.target.value)}/></div><div className="preview-actions"><button className="button button-ghost" onClick={() => {setShowPreview(false);setTranscript("");}}>Cancel</button><button className="button button-primary" onClick={submit}><Check size={16}/> Confirm & save</button></div></div> : <div className="empty-preview"><div className="empty-preview-icon"><FileText size={22}/></div><strong>No transaction yet</strong><span>Start speaking to see your transaction details here.</span><button className="text-button" onClick={() => {setTranscript("Ramesh ge 430 rupaayi saala haaku");setShowPreview(true);}}>Load demo example</button></div>}
        </div>
      </aside>
    </div>
    <div className="voice-disclaimer"><ShieldCheck size={15}/> Voice Khata is currently showing a frontend demo. Live Gnani STT/TTS will be connected in the backend integration stage.</div>
  </>;
}

function Avatar({ customer, small=false }) {
  return <div className={`customer-avatar ${customer.color || "mint"} ${small ? "avatar-small" : ""}`}>{customer.initials}</div>;
}

function CustomersPage({ customers, onAddCustomer, onSelect }) {
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const filtered = customers.filter(c => `${c.name} ${c.phone}`.toLowerCase().includes(query.toLowerCase()));
  const add = () => {
    if (!name.trim()) return;
    onAddCustomer({ name: name.trim(), phone: phone.trim() });
    setName("");setPhone("");setShowAdd(false);
  };
  return <>
    <PageIntro eyebrow="PEOPLE WHO MAKE YOUR STORE" title="Customers" description="Keep track of your regulars and their khata balances." action={<button className="button button-primary" onClick={() => setShowAdd(true)}><Plus size={17}/> Add customer</button>}/>
    <div className="customer-summary"><div><Users size={19}/><span><strong>{customers.length} customers</strong><small>in your store ledger</small></span></div><div><Wallet size={19}/><span><strong>{money(customers.reduce((s,c)=>s+c.balance,0))}</strong><small>total outstanding</small></span></div><div><Activity size={19}/><span><strong>{customers.filter(c=>c.last==="Today").length} active today</strong><small>recent activity</small></span></div></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>All customers</h3><p>Search and manage your customer records</p></div><div className="toolbar-controls"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search customers..."/></div><button className="button button-ghost" onClick={() => setQuery("")}><Filter size={16}/> Clear</button></div></div>
      <div className="table-scroll"><table><thead><tr><th>CUSTOMER</th><th>PHONE NUMBER</th><th>OUTSTANDING</th><th>LAST ACTIVITY</th><th></th></tr></thead><tbody>{filtered.map(c=><tr key={c.id}><td><div className="table-customer"><Avatar customer={c}/><div><strong>{c.name}</strong><small>{c.id}</small></div></div></td><td>{c.phone}</td><td><strong className={c.balance>0?"balance-text": "zero-balance"}>{money(c.balance)}</strong></td><td>{c.last}</td><td><button className="icon-button row-action" onClick={()=>onSelect(c)} aria-label={`View ${c.name}`}><ChevronRight size={17}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state">No customers match your search.</div>}</div>
    </section>
    {showAdd && <div className="modal-backdrop" onClick={()=>setShowAdd(false)}><div className="modal-card" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><h3>Add customer</h3><p>Create a customer record in your local ledger.</p></div><button className="icon-button" onClick={()=>setShowAdd(false)}><X size={19}/></button></div><label className="form-label">CUSTOMER NAME</label><input className="form-input" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Ramesh Kumar"/><label className="form-label">PHONE NUMBER (OPTIONAL)</label><input className="form-input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91"/><div className="modal-actions"><button className="button button-ghost" onClick={()=>setShowAdd(false)}>Cancel</button><button className="button button-primary" onClick={add} disabled={!name.trim()}>Add customer</button></div></div></div>}
  </>;
}

function TransactionTable({ transactions }) {
  return <div className="table-scroll"><table className="transaction-table"><thead><tr><th>TRANSACTION</th><th>CUSTOMER</th><th>TYPE</th><th>AMOUNT</th><th>DATE</th></tr></thead><tbody>{transactions.map(t=><tr key={t.id}><td><span className="txn-id">{t.id}</span></td><td><strong>{t.customer}</strong></td><td><span className={`type-badge ${t.type.toLowerCase()}`}>{t.type}</span></td><td><strong className={t.type==="Credit"?"credit-amount":"payment-amount"}>{t.type==="Credit"?"+":"−"}{money(t.amount)}</strong></td><td className="date-cell">{t.date}</td></tr>)}</tbody></table></div>;
}

function TransactionsPage({ transactions }) {
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("All");
  const filtered = transactions.filter(t => (filter==="All" || t.type===filter) && `${t.customer} ${t.id}`.toLowerCase().includes(query.toLowerCase()));
  const credit = transactions.filter(t=>t.type==="Credit").reduce((s,t)=>s+t.amount,0);
  const payment = transactions.filter(t=>t.type==="Payment").reduce((s,t)=>s+t.amount,0);
  return <>
    <PageIntro eyebrow="YOUR COMPLETE LEDGER" title="Transactions" description="Every credit and payment, organised in one place." action={<button className="button button-ghost" onClick={()=>window.print()}><Download size={16}/> Export / Print</button>}/>
    <div className="stats-grid transaction-stats"><StatCard label="Total credit entries" value={money(credit)} change={`${transactions.filter(t=>t.type==="Credit").length} entries`} note="in demo records" icon={ArrowUpRight} tone="green"/><StatCard label="Total payments" value={money(payment)} change={`${transactions.filter(t=>t.type==="Payment").length} entries`} note="in demo records" icon={ArrowDownLeft} tone="blue"/><StatCard label="Total transactions" value={transactions.length.toString()} change="All records" note="demo ledger" icon={FileText} tone="purple"/></div>
    <section className="panel table-panel"><div className="table-toolbar"><div><h3>All transactions</h3><p>{filtered.length} records found</p></div><div className="toolbar-controls"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search customer or ID..."/></div><select className="filter-select" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Credit</option><option>Payment</option></select></div></div><TransactionTable transactions={filtered}/>{filtered.length===0&&<div className="empty-state">No transactions found.</div>}</section>
  </>;
}

function InsightsPage({ transactions, customers }) {
  const credit = transactions.filter(t=>t.type==="Credit").reduce((s,t)=>s+t.amount,0);
  const payments = transactions.filter(t=>t.type==="Payment").reduce((s,t)=>s+t.amount,0);
  const outstanding = customers.reduce((s,c)=>s+c.balance,0);
  const barData = [{name:"Credit",amount:credit},{name:"Payments",amount:payments},{name:"Outstanding",amount:outstanding}];
  return <>
    <PageIntro eyebrow="UNDERSTAND YOUR BUSINESS" title="Insights" description="A clearer picture of your store's credit and payment activity." action={<div className="select-button static-select"><CalendarDays size={15}/> This month <ChevronDown size={14}/></div>}/>
    <div className="stats-grid"><StatCard label="Total outstanding" value={money(outstanding)} change="Current" note="customer balances" icon={Wallet} tone="orange"/><StatCard label="Credit recorded" value={money(credit)} change="All entries" note="demo records" icon={TrendingUp} tone="green"/><StatCard label="Payments received" value={money(payments)} change="All entries" note="demo records" icon={ArrowDownLeft} tone="blue"/><StatCard label="Customers with dues" value={customers.filter(c=>c.balance>0).length.toString()} change="Need follow-up" note="pending balances" icon={Users} tone="purple"/></div>
    <div className="dashboard-grid insight-grid"><section className="panel"><div className="panel-heading"><div><h3>Ledger overview</h3><p>Credit, payments and current outstanding</p></div></div><div className="insight-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={barData} margin={{top:15,right:10,left:0,bottom:0}}><CartesianGrid stroke="#edf0ed" vertical={false}/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:"#7c8981",fontSize:12}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#7c8981",fontSize:11}} tickFormatter={v=>v>=1000?`${v/1000}k`:v}/><Tooltip formatter={v=>money(v)}/><Bar dataKey="amount" fill="#27835f" radius={[7,7,0,0]} maxBarSize={62}/></BarChart></ResponsiveContainer></div></section><section className="panel"><div className="panel-heading"><div><h3>Outstanding by customer</h3><p>Customers with the highest balances</p></div></div><div className="outstanding-list">{[...customers].filter(c=>c.balance>0).sort((a,b)=>b.balance-a.balance).slice(0,5).map(c=><div className="outstanding-row" key={c.id}><Avatar customer={c} small/><span>{c.name}</span><strong>{money(c.balance)}</strong></div>)}</div></section></div>
    <div className="insight-note"><Sparkles size={17}/><span><strong>Keep your khata up to date.</strong> Record payments as they happen to keep outstanding balances accurate.</span></div>
  </>;
}

function CustomerModal({ customer, transactions, onClose }) {
  const rows = transactions.filter(t => (t.customerId ? t.customerId === customer.id : t.customer === customer.name));
  return <div className="modal-backdrop" onClick={onClose}><div className="modal-card customer-detail-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div className="table-customer"><Avatar customer={customer}/><div><h3>{customer.name}</h3><p>{customer.phone}</p></div></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div><div className="detail-balance"><span>Current outstanding</span><strong>{money(customer.balance)}</strong></div><h4>Recent transactions</h4>{rows.length ? rows.map(t=><div className="detail-txn" key={t.id}><span>{t.type} · {t.date}</span><strong className={t.type==="Credit"?"credit-amount":"payment-amount"}>{t.type==="Credit"?"+":"−"}{money(t.amount)}</strong></div>) : <p className="muted-text">No transactions recorded for this customer yet.</p>}</div></div>;
}

export default App;
