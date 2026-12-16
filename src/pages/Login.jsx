import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Brain, LogIn, Shield, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, isAuthenticated, users } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('arjun@college.edu');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (login(email, password)) {
        navigate('/');
      } else {
        setError('Invalid email or password. Use any registered email with 4+ characters.');
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #020617 0%, #0f172a 30%, #1e1b4b 60%, #0f172a 100%)' }}>

      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)', animation: 'float 4s ease-in-out infinite reverse' }} />
        <div className="absolute top-10 right-1/4 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)', animation: 'float 5s ease-in-out infinite' }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="w-full max-w-md relative z-10 animate-scale-in">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5 relative animate-pulse-glow"
            style={{ background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)' }}>
            <Brain className="w-10 h-10 text-white" />
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg, #60a5fa, #a78bfa, #60a5fa)', backgroundSize: '200% auto', animation: 'shimmer 3s linear infinite' }}>
            CrisisMemory
          </h1>
          <p className="text-slate-400 mt-2 text-sm tracking-wide">Institutional Knowledge Preservation System</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl p-8 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(30,41,59,0.8) 0%, rgba(30,27,75,0.6) 100%)', backdropFilter: 'blur(20px)', border: '1px solid rgba(99,102,241,0.2)' }}>

          {/* Top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-1"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)' }} />

          <h2 className="text-xl font-semibold text-white mb-1 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" /> Welcome Back
          </h2>
          <p className="text-sm text-slate-400 mb-6">Sign in to access your institutional knowledge</p>

          {error && (
            <div className="mb-4 p-3 rounded-xl text-sm animate-fade-in"
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-glass w-full px-4 py-3 text-sm"
                placeholder="you@college.edu"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="input-glass w-full px-4 py-3 text-sm"
                placeholder="Enter password"
              />
            </div>
            <button type="submit" disabled={isLoading}
              className="btn-gradient w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-xl text-sm cursor-pointer disabled:opacity-60">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" /> Sign In
                </>
              )}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-6 p-4 rounded-xl" style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.1)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Login</p>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {users.map(u => (
                <button key={u.email} onClick={() => { setEmail(u.email); setPassword('admin'); }}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all cursor-pointer group"
                  style={{ background: 'transparent' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,130,246,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>
                    {u.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-slate-300 group-hover:text-white transition-colors truncate">{u.name}</p>
                    <p className="text-xs text-slate-500">{u.role}</p>
                  </div>
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3 text-center">Password: any 4+ characters</p>
          </div>
        </div>
      </div>
    </div>
  );
}
