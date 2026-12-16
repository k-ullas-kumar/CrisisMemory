import { useState } from 'react';
import { Plus, CheckCircle, Circle, AlertCircle, FileText, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';
import Modal from '../components/Modal';

export default function Handover() {
  const { handovers, addHandover, currentUser } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ title: '', toMember: '', status: 'In Progress', notes: '', pendingTasks: '', documents: '', knownIssues: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addHandover({
      ...form,
      fromMember: currentUser.name,
      pendingTasks: form.pendingTasks.split('\n').filter(Boolean).map(t => ({ task: t.trim(), priority: 'Medium', done: false })),
      documents: form.documents.split(',').map(d => d.trim()).filter(Boolean),
      knownIssues: form.knownIssues.split('\n').filter(Boolean),
    });
    setForm({ title: '', toMember: '', status: 'In Progress', notes: '', pendingTasks: '', documents: '', knownIssues: '' });
    setShowAdd(false);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Smart Handover</h1>
          <p className="text-sm text-slate-400">Preserve knowledge when members leave</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="btn-gradient flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium cursor-pointer">
          <Plus className="w-4 h-4" /> New Handover
        </button>
      </div>

      <div className="space-y-4">
        {handovers.map((h, idx) => (
          <div key={h.id} className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
            <div className="px-5 py-4 cursor-pointer transition-colors hover:bg-white/[0.03]" onClick={() => setExpanded(expanded === h.id ? null : h.id)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">{h.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">{h.fromMember} → {h.toMember}</p>
                  <p className="text-xs text-slate-500 mt-1">Date: {h.date}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge>{h.status}</Badge>
                  {expanded === h.id ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </div>
              </div>
            </div>
            {expanded === h.id && (
              <div className="px-5 pb-5 space-y-4" style={{ borderTop: '1px solid rgba(59,130,246,0.1)' }}>
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-blue-400" /> Pending Tasks
                  </h4>
                  <div className="space-y-2">
                    {h.pendingTasks.map((t, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl"
                        style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.08)' }}>
                        {t.done ? <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> : <Circle className="w-4 h-4 text-slate-600 shrink-0" />}
                        <span className={`text-sm flex-1 ${t.done ? 'text-slate-500 line-through' : 'text-slate-300'}`}>{t.task}</span>
                        <Badge>{t.priority}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-blue-400" /> Related Documents
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {h.documents.map((d, idx) => (
                      <span key={idx} className="text-sm px-3 py-1.5 rounded-xl"
                        style={{ background: 'rgba(59,130,246,0.1)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.2)' }}>{d}</span>
                    ))}
                  </div>
                </div>
                {h.knownIssues?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-400" /> Known Issues
                    </h4>
                    <ul className="space-y-1.5">
                      {h.knownIssues.map((issue, idx) => (
                        <li key={idx} className="text-sm text-slate-400 flex items-start gap-2">
                          <span className="text-amber-400 mt-1">•</span> {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {h.notes && (
                  <div className="rounded-xl p-4" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}>
                    <h4 className="text-sm font-semibold mb-1 flex items-center gap-1.5" style={{ color: '#fcd34d' }}>
                      <MessageSquare className="w-4 h-4" /> Notes
                    </h4>
                    <p className="text-sm" style={{ color: '#fde68a' }}>{h.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Create New Handover" wide>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-glass w-full px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Handover To</label>
              <input value={form.toMember} onChange={e => setForm({ ...form, toMember: e.target.value })} required className="input-glass w-full px-3 py-2.5 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Pending Tasks (one per line)</label>
            <textarea value={form.pendingTasks} onChange={e => setForm({ ...form, pendingTasks: e.target.value })} rows={3} placeholder="Task 1&#10;Task 2&#10;Task 3" className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Related Documents (comma-separated)</label>
            <input value={form.documents} onChange={e => setForm({ ...form, documents: e.target.value })} className="input-glass w-full px-3 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Known Issues (one per line)</label>
            <textarea value={form.knownIssues} onChange={e => setForm({ ...form, knownIssues: e.target.value })} rows={2} className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Notes</label>
            <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <button type="submit" className="btn-gradient w-full font-medium py-2.5 rounded-xl cursor-pointer text-sm">Create Handover</button>
        </form>
      </Modal>
    </div>
  );
}
