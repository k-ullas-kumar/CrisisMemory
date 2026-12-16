import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Users, Database, AlertTriangle, Settings, Trash2, RefreshCw } from 'lucide-react';
import Badge from '../components/Badge';

export default function AdminPanel() {
  const { users, knowledge, incidents, currentUser, setKnowledge, setIncidents } = useApp();
  const [activeTab, setActiveTab] = useState('users');

  const isAdmin = currentUser.role === 'Admin';

  if (!isAdmin) {
    return (
      <div className="text-center py-20">
        <Shield className="w-16 h-16 mx-auto mb-4 text-slate-300" />
        <h2 className="text-xl font-semibold text-slate-700">Access Restricted</h2>
        <p className="text-slate-500 mt-2">You need Admin privileges to access this panel.</p>
        <p className="text-sm text-slate-400 mt-1">Current role: {currentUser.role}</p>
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
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Admin Panel</h1>
        <p className="text-sm text-slate-500">Manage users, content, and permissions</p>
      </div>

      <div className="flex gap-1 bg-slate-100 rounded-lg p-1 mb-6 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${activeTab === id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">User</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Email</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Role</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Department</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">{u.avatar}</div>
                      <span className="text-sm font-medium text-slate-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-500">{u.email}</td>
                  <td className="px-5 py-3"><Badge>{u.role}</Badge></td>
                  <td className="px-5 py-3 text-sm text-slate-500">{u.department}</td>
                  <td className="px-5 py-3 text-sm font-medium text-slate-700">{u.contributionScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Title</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Category</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {knowledge.map(k => (
                <tr key={k.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-sm font-medium text-slate-800 max-w-xs truncate">{k.title}</td>
                  <td className="px-5 py-3"><Badge>{k.category}</Badge></td>
                  <td className="px-5 py-3">
                    {k.isOutdated ? <span className="text-xs text-amber-600 font-medium">Outdated</span> : <span className="text-xs text-emerald-600 font-medium">Current</span>}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleOutdated(k.id)} title="Toggle outdated status"
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-amber-600 cursor-pointer">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button onClick={() => deleteKnowledge(k.id)} title="Delete"
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'incidents' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Title</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Severity</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-slate-500 uppercase px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {incidents.map(i => (
                <tr key={i.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-sm font-medium text-slate-800 max-w-xs truncate">{i.title}</td>
                  <td className="px-5 py-3"><Badge>{i.severity}</Badge></td>
                  <td className="px-5 py-3"><Badge>{i.status}</Badge></td>
                  <td className="px-5 py-3">
                    <button onClick={() => deleteIncident(i.id)} title="Delete"
                      className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
