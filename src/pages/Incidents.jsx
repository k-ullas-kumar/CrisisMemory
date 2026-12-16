import { useState } from 'react';
import { Plus, Search, Clock, User, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';
import Modal from '../components/Modal';

export default function Incidents() {
  const { incidents, addIncident, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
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

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Incident Management</h1>
          <p className="text-sm text-slate-500">Record and track institutional incidents</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer">
          <Plus className="w-4 h-4" /> Report Incident
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search incidents..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white cursor-pointer">
          <option>All</option>
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map(i => (
          <div key={i.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpanded(expanded === i.id ? null : i.id)}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">{i.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-1">{i.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {i.dateReported}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {i.reportedBy}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge>{i.severity}</Badge>
                  <Badge>{i.status}</Badge>
                  {expanded === i.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>
            </div>
            {expanded === i.id && (
              <div className="px-5 pb-5 border-t border-slate-100 space-y-4 mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="bg-red-50 rounded-lg p-4">
                    <h4 className="text-xs font-semibold text-red-700 uppercase mb-1">Root Cause</h4>
                    <p className="text-sm text-red-800">{i.cause}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-4">
                    <h4 className="text-xs font-semibold text-emerald-700 uppercase mb-1">Solution</h4>
                    <p className="text-sm text-emerald-800">{i.solution}</p>
                  </div>
                </div>
                {i.preventionSteps && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-xs font-semibold text-blue-700 uppercase mb-1">Prevention Steps</h4>
                    <p className="text-sm text-blue-800">{i.preventionSteps}</p>
                  </div>
                )}
                {i.timeline?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Incident Timeline</h4>
                    <div className="relative pl-6 space-y-3">
                      <div className="absolute left-2 top-1 bottom-1 w-0.5 bg-slate-200" />
                      {i.timeline.map((t, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-4 top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-white" />
                          <div className="text-sm">
                            <span className="font-medium text-slate-700">{t.time}</span>
                            <span className="text-slate-500 ml-2">{t.event}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {i.tags?.map(t => (
                    <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Report New Incident" wide>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Severity</label>
                <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white">
                  <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white">
                  <option>Active</option><option>Resolved</option><option>Pending Review</option>
                </select>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} required
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Root Cause</label>
            <textarea value={form.cause} onChange={e => setForm({ ...form, cause: e.target.value })} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Solution</label>
            <textarea value={form.solution} onChange={e => setForm({ ...form, solution: e.target.value })} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Prevention Steps</label>
            <textarea value={form.preventionSteps} onChange={e => setForm({ ...form, preventionSteps: e.target.value })} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tags (comma-separated)</label>
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer">
            Submit Incident Report
          </button>
        </form>
      </Modal>
    </div>
  );
}
