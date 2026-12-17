import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Users, Database, AlertTriangle, Trash2, RefreshCw } from 'lucide-react';
import Badge from '../components/Badge';

export default function AdminPanel() {
  const { users, knowledge, incidents, currentUser, setKnowledge, setIncidents } = useApp();
  const [activeTab, setActiveTab] = useState('users');

  const isAdmin = currentUser.role === 'Admin';

  if (!isAdmin) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <Shield className="w-16 h-16 mx-auto mb-4 text-slate-600" />
        <h2 className="text-xl font-semibold text-slate-300">Access Restricted</h2>
        <p className="text-slate-500 mt-2">You need Admin privileges to access this panel.</p>
        <p className="text-sm text-slate-600 mt-1">Current role: {currentUser.role}</p>
      </div>
    );
  }

  const tabs = [
    { id: 'users', label: 'Users', icon: Users },
    { id: 'knowledge', label: 'Knowledge', icon: Database },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
  ];

  const toggleOutdated = (id) => {
    setKnowledge(prev => prev.map(k => k.id === id ? { ...k, isOutdated: !k.isOutdated } : k));
  };

  const deleteKnowledge = (id) => {
    setKnowledge(prev => prev.filter(k => k.id !== id));
  };

  const deleteIncident = (id) => {
    setIncidents(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold theme-text">Admin Panel</h1>
        <p className="text-sm theme-text-secondary">Manage users, content, and permissions</p>
      </div>

      <div className="flex gap-1 p-1 mb-6 w-fit rounded-xl" style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.1)' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
            style={activeTab === id ? { background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(99,102,241,0.2))', color: '#fff', border: '1px solid rgba(59,130,246,0.3)' } : { color: '#94a3b8', background: 'transparent', border: '1px solid transparent' }}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'users' && (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'rgba(15,23,42,0.5)', borderBottom: '1px solid rgba(59,130,246,0.1)' }}>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">User</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Email</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Role</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Department</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Score</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: '1px solid rgba(59,130,246,0.05)' }}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{ background: 'linear-gradient(135deg, #2563eb, #7c3aed)' }}>{u.avatar}</div>
                        <span className="text-sm font-medium text-slate-200">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-400">{u.email}</td>
                    <td className="px-5 py-3"><Badge>{u.role}</Badge></td>
                    <td className="px-5 py-3 text-sm text-slate-400">{u.department}</td>
                    <td className="px-5 py-3 text-sm font-medium text-slate-300">{u.contributionScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'rgba(15,23,42,0.5)', borderBottom: '1px solid rgba(59,130,246,0.1)' }}>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Title</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Category</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {knowledge.map(k => (
                  <tr key={k.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: '1px solid rgba(59,130,246,0.05)' }}>
                    <td className="px-5 py-3 text-sm font-medium text-slate-200 max-w-xs truncate">{k.title}</td>
                    <td className="px-5 py-3"><Badge>{k.category}</Badge></td>
                    <td className="px-5 py-3">
                      {k.isOutdated ? <span className="text-xs font-medium" style={{ color: '#fcd34d' }}>Outdated</span> : <span className="text-xs font-medium" style={{ color: '#6ee7b7' }}>Current</span>}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleOutdated(k.id)} title="Toggle outdated"
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-500 hover:text-amber-400"
                          style={{ background: 'rgba(59,130,246,0.05)' }}>
                          <RefreshCw className="w-4 h-4" />
                        </button>
                        <button onClick={() => deleteKnowledge(k.id)} title="Delete"
                          className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-500 hover:text-red-400"
                          style={{ background: 'rgba(59,130,246,0.05)' }}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'incidents' && (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'rgba(15,23,42,0.5)', borderBottom: '1px solid rgba(59,130,246,0.1)' }}>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Title</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Severity</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map(i => (
                  <tr key={i.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: '1px solid rgba(59,130,246,0.05)' }}>
                    <td className="px-5 py-3 text-sm font-medium text-slate-200 max-w-xs truncate">{i.title}</td>
                    <td className="px-5 py-3"><Badge>{i.severity}</Badge></td>
                    <td className="px-5 py-3"><Badge>{i.status}</Badge></td>
                    <td className="px-5 py-3">
                      <button onClick={() => deleteIncident(i.id)} title="Delete"
                        className="p-1.5 rounded-lg cursor-pointer transition-colors text-slate-500 hover:text-red-400"
                        style={{ background: 'rgba(59,130,246,0.05)' }}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
