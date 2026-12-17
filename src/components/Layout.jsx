import { useState, useRef, useEffect } from 'react';
import { Outlet, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import InteractiveBackground from './InteractiveBackground';
import CustomCursor from './CustomCursor';
import { Menu, Bell, Sun, Moon, X, Clock, LifeBuoy, MessageCircle, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated, notifications, unreadCount, markNotificationRead, markAllNotificationsRead, clearNotifications, theme, toggleTheme } = useApp();

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const timeAgo = (ts) => {
    const diff = Date.now() - new Date(ts).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  const notifIcon = (type) => {
    if (type === 'help_request') return <LifeBuoy className="w-4 h-4 text-amber-400" />;
    if (type === 'help_response') return <MessageCircle className="w-4 h-4 text-cyan-400" />;
    return <Bell className="w-4 h-4 text-blue-400" />;
  };

  return (
    <div className="min-h-screen theme-bg transition-colors duration-500 relative">
      {/* Custom 3D Cursor */}
      <CustomCursor />

      {/* Interactive Network Background — reacts to cursor */}
      <InteractiveBackground />

      {/* CSS Animated Background Layer */}
      <div className="animated-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="aurora-band" />
        <div className="particle" /><div className="particle" /><div className="particle" />
        <div className="particle" /><div className="particle" /><div className="particle" />
        <div className="particle" /><div className="particle" />
        <div className="grid-overlay" />
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-64 relative z-10">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 px-4 py-3 flex items-center justify-between glass-header">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg cursor-pointer theme-text-secondary hover:theme-text transition-colors lg:hidden"
            style={{ background: 'var(--glass-bg)' }}>
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button onClick={toggleTheme}
              className="relative w-14 h-7 rounded-full cursor-pointer transition-all duration-500 overflow-hidden theme-toggle-track"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              <div className={`absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 theme-toggle-thumb ${theme === 'dark' ? 'left-0.5' : 'left-7'}`}>
                {theme === 'dark' ? <Moon className="w-3.5 h-3.5 text-indigo-200" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
              </div>
            </button>

            {/* Notification Bell */}
            <div ref={notifRef} className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-xl cursor-pointer transition-all hover-glow glass-card-interactive">
                <Bell className="w-5 h-5 theme-text-secondary" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center animate-bounce-in notification-badge">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {notifOpen && (
                <div className="absolute right-0 top-12 w-80 sm:w-96 max-h-[70vh] overflow-y-auto rounded-2xl shadow-2xl animate-scale-in glass-dropdown z-50">
                  <div className="sticky top-0 px-4 py-3 flex items-center justify-between rounded-t-2xl glass-dropdown-header">
                    <h3 className="text-sm font-semibold theme-text flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-400" /> Notifications
                    </h3>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 && (
                        <button onClick={markAllNotificationsRead}
                          className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer flex items-center gap-1 transition-colors">
                          <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                        </button>
                      )}
                      {notifications.length > 0 && (
                        <button onClick={() => { clearNotifications(); setNotifOpen(false); }}
                          className="text-xs text-slate-500 hover:text-red-400 cursor-pointer transition-colors">
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="p-8 text-center">
                      <Bell className="w-10 h-10 mx-auto mb-2 text-slate-600" />
                      <p className="text-sm theme-text-secondary">No notifications</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-blue-500/10">
                      {notifications.slice(0, 20).map(n => (
                        <div key={n.id}
                          className={`px-4 py-3 cursor-pointer transition-all hover-glow ${!n.read ? 'notif-unread' : ''}`}
                          onClick={() => { markNotificationRead(n.id); navigate('/help-center'); setNotifOpen(false); }}>
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 shrink-0">{notifIcon(n.type)}</div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium theme-text leading-snug">{n.title}</p>
                              <p className="text-xs theme-text-secondary mt-0.5 line-clamp-2">{n.message}</p>
                              <div className="flex items-center gap-2 mt-1.5 text-xs theme-text-muted">
                                <Clock className="w-3 h-3" /> {timeAgo(n.timestamp)}
                              </div>
                            </div>
                            {!n.read && <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0 animate-pulse-glow" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
