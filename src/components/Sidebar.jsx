import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, AlertTriangle, Search, ArrowRightLeft, Share2, BarChart3, Shield, LogOut, Brain, Sparkles, LifeBuoy } from 'lucide-react';
import { useApp } from '../context/AppContext';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/vault', icon: Database, label: 'Knowledge Vault' },
  { to: '/incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/help-center', icon: LifeBuoy, label: 'Help Center' },
  { to: '/search', icon: Search, label: 'Smart Search' },
  { to: '/handover', icon: ArrowRightLeft, label: 'Handover' },
  { to: '/knowledge-map', icon: Share2, label: 'Knowledge Map' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin', icon: Shield, label: 'Admin Panel' },
];

export default function Sidebar({ open, onClose }) {
  const { currentUser, logout, helpRequests } = useApp();
  const openHelpCount = helpRequests.filter(h => h.status === 'open').length;

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: 'linear-gradient(180deg, var(--sidebar-bg-start) 0%, var(--sidebar-bg-mid) 50%, var(--sidebar-bg-end) 100%)', borderRight: '1px solid var(--border-subtle)' }}>

        {/* Logo */}
        <div className="p-5 flex items-center gap-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center avatar-gradient logo-idle">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white flex items-center gap-1.5">
              CrisisMemory
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-float" />
            </h1>
            <p className="text-[10px] text-slate-500 tracking-wider uppercase">Knowledge System</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto px-3 space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 relative sidebar-nav-link ${isActive
                  ? 'text-white font-medium sidebar-link-active'
                  : 'text-slate-400 hover:text-white'
                }`
              }
              style={({ isActive }) => isActive ? {
                background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(99,102,241,0.2))',
                border: '1px solid rgba(59,130,246,0.3)',
                boxShadow: '0 0 20px rgba(59,130,246,0.1)'
              } : {
                background: 'transparent',
                border: '1px solid transparent'
              }}
            >
              <Icon className="w-4.5 h-4.5" />
              {label}
              {to === '/help-center' && openHelpCount > 0 && (
                <span className="absolute right-3 w-5 h-5 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center animate-pulse-glow">
                  {openHelpCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="p-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center gap-3 mb-3 p-2 rounded-xl"
            style={{ background: 'rgba(59,130,246,0.08)' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 avatar-gradient">
              {currentUser.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-blue-400">{currentUser.role}</p>
            </div>
          </div>
          <button onClick={logout}
            className="flex items-center gap-2 text-sm w-full px-3 py-2 rounded-xl cursor-pointer transition-all btn-signout">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
