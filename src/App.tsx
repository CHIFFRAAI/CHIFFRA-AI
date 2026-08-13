import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  FileBarChart,
  FileText,
  LayoutDashboard,
  Lightbulb,
  Menu,
  MoreHorizontal,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  WalletCards,
  X,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const navGroups: { label: string; items: { label: string; icon: LucideIcon }[] }[] = [
  {
    label: 'MAIN',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard },
      { label: 'Analytics', icon: BarChart3 },
      { label: 'AI Insights', icon: Sparkles },
      { label: 'Reports', icon: FileBarChart },
    ],
  },
  {
    label: 'BUSINESS',
    items: [
      { label: 'Sales', icon: ShoppingBag },
      { label: 'Customers', icon: Users },
      { label: 'Products', icon: Package },
      { label: 'Campaigns', icon: Target },
      { label: 'Expenses', icon: WalletCards },
      { label: 'Integrations', icon: Zap },
    ],
  },
  { label: 'SETTINGS', items: [{ label: 'Settings', icon: Settings }] },
];

const kpis = [
  { title: 'Total Revenue', value: '$48,650', change: '+23.5%', detail: 'vs last month', icon: CircleDollarSign, tone: 'violet', data: '0,25 15,19 29,23 43,16 58,20 72,12 86,18 99,11 114,16 128,8 143,13 158,4 174,9 190,0' },
  { title: 'Total Profit', value: '$18,650', change: '+18.2%', detail: 'vs last month', icon: TrendingUp, tone: 'blue', data: '0,27 15,22 29,24 43,17 58,21 72,13 86,18 99,12 114,16 128,7 143,12 158,4 174,9 190,1' },
  { title: 'Total Sales', value: '1,250', change: '+15.7%', detail: 'vs last month', icon: Activity, tone: 'lime', data: '0,28 15,24 29,18 43,21 58,14 72,18 86,9 99,14 114,8 128,12 143,5 158,10 174,3 190,7' },
  { title: 'New Customers', value: '320', change: '+12.4%', detail: 'vs last month', icon: Users, tone: 'amber', data: '0,28 15,24 29,25 43,18 58,21 72,15 86,18 99,12 114,15 128,9 143,12 158,5 174,8 190,2' },
];

const insights = [
  { title: 'Revenue is growing', text: 'Revenue increased compared with last month.', icon: TrendingUp, tone: 'violet' },
  { title: 'Marketing anomaly', text: 'Campaign spend is higher than average.', icon: Activity, tone: 'amber' },
  { title: 'AI Recommendation', text: 'Focus on repeat customers to maximize growth.', icon: Lightbulb, tone: 'lime' },
];

const sources = [
  { name: 'Direct Sales', value: 41, color: '#a855f7' },
  { name: 'Organic Search', value: 25, color: '#7c5ce8' },
  { name: 'Social Media', value: 19, color: '#5c7cf2' },
  { name: 'Website', value: 15, color: '#b4e769' },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-lockup ${compact ? 'brand-lockup-compact' : ''}`}>
      <div className="brand-mark"><img src="/brand/logo.png" alt="CHIFFRA AI logo" /></div>
      {!compact && <div className="brand-type"><strong>CHIFFRA <span>AI</span></strong><small>DECODE YOUR NUMBERS, GROW YOUR REVENUE</small></div>}
    </div>
  );
}

function Sidebar({ collapsed, onToggle, mobileOpen, onClose, activeLabel, onSelect }: { collapsed: boolean; onToggle: () => void; mobileOpen: boolean; onClose: () => void; activeLabel: string; onSelect: (label: string) => void }) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'sidebar-mobile-open' : ''}`}>
      <div className="sidebar-top"><Logo compact={collapsed} /><button className="collapse-top-button" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}</button><button className="mobile-close" onClick={onClose} aria-label="Close menu"><X size={18} /></button></div>
      {!collapsed && <div className="sidebar-tagline">Intelligence for every decision</div>}
      <nav className="sidebar-nav">
        {navGroups.map((group) => (
          <div className="nav-group" key={group.label}>
            {!collapsed && <div className="nav-label">{group.label}</div>}
            {group.items.map(({ label, icon: Icon }) => (
              <button className={`nav-item ${label === activeLabel ? 'nav-item-active' : ''}`} key={label} title={collapsed ? label : undefined} onClick={() => { onSelect(label); onClose(); }}>
                <Icon size={17} strokeWidth={1.8} />
                {!collapsed && <span>{label}</span>}
                {label === activeLabel && !collapsed && <span className="active-dot" />}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {!collapsed && <div className="upgrade-card"><div className="upgrade-icon"><Zap size={16} /></div><strong>Unlock deeper clarity</strong><p>Explore advanced intelligence for your business.</p><button>Explore Pro <ArrowUpRight size={14} /></button></div>}
        <button className="collapse-button" onClick={onToggle}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />} {!collapsed && <span>Collapse sidebar</span>}</button>
      </div>
    </aside>
  );
}

function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="topbar">
      <button className="mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
      <div className="search-box"><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></div>
      <div className="topbar-actions"><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><span>3</span></button><button className="icon-button" aria-label="Settings"><Settings size={18} /></button><div className="profile"><div className="avatar">BO</div><div className="profile-copy"><strong>Business Owner</strong><span>Administrator</span></div><ChevronDown size={15} /></div></div>
    </header>
  );
}

function KpiCard({ item }: { item: typeof kpis[number] }) {
  const Icon = item.icon;
  return <article className={`kpi-card kpi-${item.tone}`}><div className="kpi-top"><div className="kpi-icon"><Icon size={18} /></div><MoreHorizontal size={17} className="muted-icon" /></div><div className="kpi-title">{item.title}</div><div className="kpi-value">{item.value}</div><div className="kpi-footer"><span className="positive"><ArrowUpRight size={14} /> {item.change}</span><span>{item.detail}</span></div><svg className="mini-chart" viewBox="0 0 190 34" preserveAspectRatio="none"><polyline points={item.data} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg></article>;
}

function RevenueChart() {
  return <article className="panel revenue-panel"><div className="panel-header"><div><div className="eyebrow"><span className="eyebrow-mark" /> PERFORMANCE</div><h2>Revenue Overview</h2></div><div className="panel-tools"><button className="select-button">This week <ChevronDown size={14} /></button><button className="more-button"><MoreHorizontal size={17} /></button></div></div><div className="chart-summary"><strong>$48,650</strong><span><ArrowUpRight size={14} /> 23.5%</span><small>vs last month</small></div><div className="chart-wrap"><div className="chart-y-labels"><span>$60K</span><span>$45K</span><span>$30K</span><span>$15K</span><span>$0</span></div><svg className="revenue-chart" viewBox="0 0 760 210" preserveAspectRatio="none" role="img" aria-label="Revenue rising throughout the week"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9f5cff" stopOpacity=".38" /><stop offset="100%" stopColor="#9f5cff" stopOpacity="0" /></linearGradient></defs><g className="grid-lines"><line x1="0" y1="14" x2="760" y2="14" /><line x1="0" y1="60" x2="760" y2="60" /><line x1="0" y1="106" x2="760" y2="106" /><line x1="0" y1="152" x2="760" y2="152" /><line x1="0" y1="198" x2="760" y2="198" /></g><path d="M0 174 L24 165 L43 171 L63 151 L82 158 L103 132 L121 143 L143 109 L160 118 L181 138 L201 120 L220 129 L242 93 L263 84 L280 96 L300 73 L319 80 L338 58 L359 68 L379 47 L398 54 L418 80 L436 67 L456 82 L478 70 L498 86 L518 60 L537 75 L557 51 L577 70 L598 57 L618 42 L639 14 L658 29 L678 46 L696 37 L716 53 L735 42 L760 27 L760 198 L0 198 Z" fill="url(#chartFill)" /><path className="chart-line" d="M0 174 L24 165 L43 171 L63 151 L82 158 L103 132 L121 143 L143 109 L160 118 L181 138 L201 120 L220 129 L242 93 L263 84 L280 96 L300 73 L319 80 L338 58 L359 68 L379 47 L398 54 L418 80 L436 67 L456 82 L478 70 L498 86 L518 60 L537 75 L557 51 L577 70 L598 57 L618 42 L639 14 L658 29 L678 46 L696 37 L716 53 L735 42 L760 27" fill="none" /></svg><div className="chart-x-labels"><span>May 20</span><span>May 21</span><span>May 22</span><span>May 23</span><span>May 24</span><span>May 25</span><span>May 26</span></div></div></article>;
}

function AIInsights() {
  return <article className="panel insights-panel"><div className="panel-header"><div><div className="eyebrow"><Sparkles size={12} /> CHIFFRA INTELLIGENCE</div><h2>AI Insights</h2></div><button className="text-button">View all <ArrowUpRight size={14} /></button></div><div className="insight-list">{insights.map(({ title, text, icon: Icon, tone }) => <div className="insight" key={title}><div className={`insight-icon insight-${tone}`}><Icon size={16} /></div><div><strong>{title}</strong><p>{text}</p></div><ChevronRight size={15} className="insight-arrow" /></div>)}</div><div className="intelligence-footer"><Bot size={16} /><span>Ask anything about your business</span><ArrowUpRight size={14} /></div></article>;
}

function RevenueSources() {
  return <article className="panel sources-panel"><div className="panel-header"><div><div className="eyebrow"><span className="eyebrow-mark" /> ACQUISITION</div><h2>Revenue Sources</h2></div><button className="select-button">This month <ChevronDown size={14} /></button></div><div className="sources-body"><div className="donut"><div><strong>$48.6K</strong><span>Total revenue</span></div></div><div className="source-list">{sources.map((source) => <div className="source-row" key={source.name}><div className="source-name"><span className="source-dot" style={{ backgroundColor: source.color }} />{source.name}<strong>{source.value}%</strong></div><div className="progress"><span style={{ width: `${source.value}%`, backgroundColor: source.color }} /></div></div>)}</div></div></article>;
}

function QuickActions() {
  const actions = [{ label: 'Generate report', icon: FileText }, { label: 'Ask CHIFFRA', icon: Bot }, { label: 'View recommendations', icon: Lightbulb }];
  return <article className="panel quick-panel"><div className="panel-header"><div><div className="eyebrow"><span className="eyebrow-mark" /> SHORTCUTS</div><h2>Quick Actions</h2></div><button className="more-button"><MoreHorizontal size={17} /></button></div><div className="quick-list">{actions.map(({ label, icon: Icon }) => <button className="quick-action" key={label}><span><Icon size={17} /></span><strong>{label}</strong><ArrowUpRight size={15} /></button>)}</div><div className="quick-note"><Clock3 size={14} /> Last synced just now</div></article>;
}

function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(['Welcome back. What would you like to understand about your business?']);
  const sendMessage = () => {
    const nextMessage = message.trim();
    if (!nextMessage) return;
    setMessages((current) => [...current, nextMessage]);
    setMessage('');
  };
  return <div className={`assistant ${open ? 'assistant-open' : ''}`}><div className="assistant-panel" aria-hidden={!open}><div className="assistant-panel-header"><div><span><Bot size={14} /> CHIFFRA AI</span><strong>Your business copilot</strong></div><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={16} /></button></div><div className="assistant-messages">{messages.map((item, index) => <div className={`assistant-message ${index % 2 ? 'assistant-message-user' : ''}`} key={`${item}-${index}`}>{item}</div>)}</div><div className="assistant-input"><input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') sendMessage(); }} placeholder="Ask about your business" aria-label="Ask CHIFFRA AI" /><button onClick={sendMessage} aria-label="Send message"><Send size={15} /></button></div></div><button className="assistant-button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close CHIFFRA AI assistant' : 'Open CHIFFRA AI assistant'}><Bot size={22} /></button></div>;
}

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState('Dashboard');
  return <div className="app-shell"><div className="ambient ambient-one" /><div className="ambient ambient-two" /><Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} activeLabel={activeLabel} onSelect={setActiveLabel} /><main className={`main-content ${collapsed ? 'main-content-expanded' : ''}`}><div className="main-stage"><img className="watermark" src="/brand/watermark.png" alt="" aria-hidden="true" /><Header onMenu={() => setMobileOpen(true)} /><div className="dashboard-content"><div className="page-heading"><div><div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><strong>Overview</strong></div><h1>Business Overview <span className="heading-hand" role="img" aria-label="waving hand">&#x1F44B;</span></h1><p>Here&apos;s what&apos;s happening with your business today.</p></div><button className="date-selector"><CalendarDays size={16} /><span>May 20, 2024 — May 26, 2024</span><ChevronDown size={15} /></button></div><section className="kpi-grid">{kpis.map((item) => <KpiCard item={item} key={item.title} />)}</section><section className="main-grid"><RevenueChart /><AIInsights /></section><section className="secondary-grid"><RevenueSources /><QuickActions /></section></div></div></main><FloatingAssistant /></div>;
}

export default App;
