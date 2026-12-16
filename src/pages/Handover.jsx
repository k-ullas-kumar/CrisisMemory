import { useState } from 'react';
import { Plus, CheckCircle, Circle, AlertCircle, FileText, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';
import Modal from '../components/Modal';

export default function Handover() {
  const { handovers, addHandover, currentUser } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({
    title: '', toMember: '', status: 'In Progress', notes: '',
    pendingTasks: '', documents: '', knownIssues: '',
  });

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
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Smart Handover</h1>
          <p className="text-sm text-slate-500">Preserve knowledge when members leave</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer">
          <Plus className="w-4 h-4" /> New Handover
        </button>
      </div>

      <div className="space-y-4">
        {handovers.map(h => (
          <div key={h.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpanded(expanded === h.id ? null : h.id)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{h.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{h.fromMember} → {h.toMember}</p>
                  <p className="text-xs text-slate-400 mt-1">Date: {h.date}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge>{h.status}</Badge>
                  {expanded === h.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>
            </div>
            {expanded === h.id && (
              <div className="px-5 pb-5 border-t border-slate-100 space-y-4 mt-0">
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-blue-600" /> Pending Tasks
                  </h4>
                  <div className="space-y-2">
                    {h.pendingTasks.map((t, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-lg">
                        {t.done ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> : <Circle className="w-4 h-4 text-slate-300 shrink-0" />}
                        <span className={`text-sm flex-1 ${t.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{t.task}</span>
                        <Badge>{t.priority}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-blue-600" /> Related Documents
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {h.documents.map((d, idx) => (
                      <span key={idx} className="text-sm bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg">{d}</span>
                    ))}
                  </div>
                </div>

                {h.knownIssues?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-500" /> Known Issues
                    </h4>
                    <ul className="space-y-1.5">
                      {h.knownIssues.map((issue, idx) => (
                        <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="text-amber-500 mt-1">•</span> {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {h.notes && (
                  <div className="bg-amber-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-amber-700 mb-1 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4" /> Notes
                    </h4>
                    <p className="text-sm text-amber-800">{h.notes}</p>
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
              <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Handover To</label>
              <input value={form.toMember} onChange={e => setForm({ ...form, toMember: e.target.value })} required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Pending Tasks (one per line)</label>
            <textarea value={form.pendingTasks} onChange={e => setForm({ ...form, pendingTasks: e.target.value })} rows={3}
              placeholder="Task 1&#10;Task 2&#10;Task 3"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Related Documents (comma-separated)</label>
            <input value={form.documents} onChange={e => setForm({ ...form, documents: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Known Issues (one per line)</label>
            <textarea value={form.knownIssues} onChange={e => setForm({ ...form, knownIssues: e.target.value })} rows={2}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
            <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer">
            Create Handover
          </button>
        </form>
      </Modal>
    </div>
  );
}
