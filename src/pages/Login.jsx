import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Brain, LogIn } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { login, isAuthenticated, users } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('arjun@college.edu');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate('/');
    } else {
      setError('Invalid email or password. Use any registered email with 4+ characters.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">CrisisMemory</h1>
          <p className="text-slate-500 mt-1">Institutional Knowledge Preservation System</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h2 className="text-xl font-semibold text-slate-800 mb-6">Sign In</h2>

          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                placeholder="you@college.edu"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer">
              <LogIn className="w-4 h-4" /> Sign In
            </button>
          </form>

          <div className="mt-6 p-4 bg-slate-50 rounded-lg">
            <p className="text-xs font-medium text-slate-500 mb-2">Demo Accounts:</p>
            {users.map(u => (
              <button key={u.email} onClick={() => { setEmail(u.email); setPassword('admin'); }}
                className="block text-xs text-blue-600 hover:underline cursor-pointer mb-0.5">
                {u.name} — {u.email} ({u.role})
              </button>
            ))}
            <p className="text-xs text-slate-400 mt-2">Password: any 4+ characters</p>
          </div>
        </div>
      </div>
    </div>
  );
}
