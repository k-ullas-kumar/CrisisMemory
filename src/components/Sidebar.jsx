import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, AlertTriangle, Search, ArrowRightLeft, Share2, BarChart3, Shield, LogOut, Brain } from 'lucide-react';
import { useApp } from '../context/AppContext';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/vault', icon: Database, label: 'Knowledge Vault' },
  { to: '/incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/search', icon: Search, label: 'Smart Search' },
  { to: '/handover', icon: ArrowRightLeft, label: 'Handover' },
  { to: '/knowledge-map', icon: Share2, label: 'Knowledge Map' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin', icon: Shield, label: 'Admin Panel' },
];

export default function Sidebar({ open, onClose }) {
  const { currentUser, logout } = useApp();

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Brain className="w-7 h-7 text-blue-600" />
            <h1 className="text-lg font-bold text-slate-800">CrisisMemory</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">Institutional Knowledge</p>
        </div>

        <nav className="flex-1 py-3 overflow-y-auto">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${isActive ? 'bg-blue-50 text-blue-700 font-medium border-r-3 border-blue-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'}`
              }
            >
              <Icon className="w-4.5 h-4.5" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              {currentUser.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500">{currentUser.role}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 transition-colors cursor-pointer">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
