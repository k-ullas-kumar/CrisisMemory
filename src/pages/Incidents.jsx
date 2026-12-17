import { useState } from 'react';
import { Plus, Search, Clock, User, ChevronDown, ChevronUp, LifeBuoy, Send, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';
import Modal from '../components/Modal';

export default function Incidents() {
  const { incidents, addIncident, currentUser, sendHelpRequest, helpRequests } = useApp();
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [showHelp, setShowHelp] = useState(null);
  const [helpMessage, setHelpMessage] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({
    title: '', severity: 'Medium', status: 'Active', description: '', cause: '', solution: '', preventionSteps: '', tags: '',
  });

  const filtered = incidents.filter(i => {
    const matchesSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severityFilter === 'All' || i.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addIncident({
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      reportedBy: currentUser.name,
      resolvedBy: form.status === 'Resolved' ? currentUser.name : '',
      dateResolved: form.status === 'Resolved' ? new Date().toISOString().slice(0, 10) : '',
      timeline: [],
    });
    setForm({ title: '', severity: 'Medium', status: 'Active', description: '', cause: '', solution: '', preventionSteps: '', tags: '' });
    setShowAdd(false);
  };

  const handleSendHelp = (incidentId) => {
    if (!helpMessage.trim()) return;
    sendHelpRequest(incidentId, helpMessage.trim());
    setHelpMessage('');
    setShowHelp(null);
  };

  const getHelpCount = (incidentId) => {
    return helpRequests.filter(hr => hr.incidentId === incidentId && hr.status === 'open').length;
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold theme-text">Incident Management</h1>
          <p className="text-sm theme-text-secondary">Record and track institutional incidents</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="btn-gradient flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium cursor-pointer">
          <Plus className="w-4 h-4" /> Report Incident
        </button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search incidents..."
            className="input-glass w-full pl-9 pr-4 py-2.5 text-sm" />
        </div>
        <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)}
          className="input-glass px-3 py-2.5 text-sm cursor-pointer">
          <option>All</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((i, idx) => (
          <div key={i.id} className="glass-card overflow-hidden animate-fade-in group" style={{ animationDelay: `${idx * 50}ms` }}>
            <div className="px-5 py-4 cursor-pointer transition-all hover-glow" onClick={() => setExpanded(expanded === i.id ? null : i.id)}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold theme-text">{i.title}</h3>
                  <p className="text-sm theme-text-secondary mt-1 line-clamp-1">{i.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs theme-text-muted">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {i.dateReported}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {i.reportedBy}</span>
                    {getHelpCount(i.id) > 0 && (
                      <span className="flex items-center gap-1 text-amber-400">
                        <LifeBuoy className="w-3 h-3" /> {getHelpCount(i.id)} help request{getHelpCount(i.id) > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge>{i.severity}</Badge>
                  <Badge>{i.status}</Badge>
                  {expanded === i.id ? <ChevronUp className="w-4 h-4 theme-text-muted" /> : <ChevronDown className="w-4 h-4 theme-text-muted" />}
                </div>
              </div>
            </div>
            {expanded === i.id && (
              <div className="px-5 pb-5 space-y-4 border-t border-blue-500/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="rounded-xl p-4" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}>
                    <h4 className="text-xs font-semibold uppercase mb-1" style={{ color: '#fca5a5' }}>Root Cause</h4>
                    <p className="text-sm" style={{ color: '#fecaca' }}>{i.cause || 'Not identified yet'}</p>
                  </div>
                  <div className="rounded-xl p-4" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
                    <h4 className="text-xs font-semibold uppercase mb-1" style={{ color: '#6ee7b7' }}>Solution</h4>
                    <p className="text-sm" style={{ color: '#a7f3d0' }}>{i.solution || 'No solution yet'}</p>
                  </div>
                </div>
                {i.preventionSteps && (
                  <div className="rounded-xl p-4" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
                    <h4 className="text-xs font-semibold uppercase mb-1" style={{ color: '#93c5fd' }}>Prevention Steps</h4>
                    <p className="text-sm" style={{ color: '#bfdbfe' }}>{i.preventionSteps}</p>
                  </div>
                )}
                {i.timeline?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold theme-text mb-3">Incident Timeline</h4>
                    <div className="relative pl-6 space-y-3">
                      <div className="absolute left-2 top-1 bottom-1 w-0.5" style={{ background: 'rgba(59,130,246,0.3)' }} />
                      {i.timeline.map((t, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full ring-2 ring-slate-800" style={{ background: '#3b82f6' }} />
                          <div className="text-sm">
                            <span className="font-medium theme-text">{t.time}</span>
                            <span className="theme-text-secondary ml-2">{t.event}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {i.tags?.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(100,116,139,0.15)', color: '#94a3b8', border: '1px solid rgba(100,116,139,0.2)' }}>{t}</span>
                  ))}
                </div>

                {/* Ask for Help Button */}
                {i.status === 'Active' && (
                  <div className="pt-2 border-t border-blue-500/10">
                    {showHelp === i.id ? (
                      <div className="space-y-3 animate-fade-in">
                        <div className="flex items-center gap-2 mb-2">
                          <LifeBuoy className="w-4 h-4 text-cyan-400" />
                          <span className="text-sm font-medium theme-text">Request help from your team</span>
                        </div>
                        <textarea
                          value={helpMessage}
                          onChange={e => setHelpMessage(e.target.value)}
                          placeholder="Describe what you're stuck on and what kind of help you need..."
                          rows={3}
                          className="input-glass w-full px-4 py-3 text-sm resize-none"
                        />
                        <div className="flex gap-2">
                          <button onClick={() => handleSendHelp(i.id)}
                            className="btn-gradient flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer">
                            <Send className="w-3.5 h-3.5" /> Broadcast Help Request
                          </button>
                          <button onClick={() => { setShowHelp(null); setHelpMessage(''); }}
                            className="px-4 py-2 rounded-xl text-sm cursor-pointer theme-text-secondary hover:theme-text transition-colors glass-card-interactive">
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => setShowHelp(i.id)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all help-btn-glow">
                        <LifeBuoy className="w-4 h-4" />
                        <span>Ask for Suggestions</span>
                        <MessageCircle className="w-3.5 h-3.5 ml-1 opacity-60" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Report New Incident" wide>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-glass w-full px-3 py-2.5 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Severity</label>
                <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })} className="input-glass w-full px-3 py-2.5 text-sm">
                  <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="input-glass w-full px-3 py-2.5 text-sm">
                  <option>Active</option><option>Resolved</option><option>Pending Review</option>
                </select>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} required className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Root Cause</label>
            <textarea value={form.cause} onChange={e => setForm({ ...form, cause: e.target.value })} rows={2} className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Solution</label>
            <textarea value={form.solution} onChange={e => setForm({ ...form, solution: e.target.value })} rows={2} className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Prevention Steps</label>
            <textarea value={form.preventionSteps} onChange={e => setForm({ ...form, preventionSteps: e.target.value })} rows={2} className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Tags (comma-separated)</label>
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} className="input-glass w-full px-3 py-2.5 text-sm" />
          </div>
          <button type="submit" className="btn-gradient w-full font-medium py-2.5 rounded-xl cursor-pointer text-sm">Submit Incident Report</button>
        </form>
      </Modal>
    </div>
  );
}
