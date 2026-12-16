import { useState } from 'react';
import { Plus, Search, Eye, Calendar, Tag, AlertCircle, ChevronDown, ChevronUp, History } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/seedData';
import Badge from '../components/Badge';
import Modal from '../components/Modal';

export default function KnowledgeVault() {
  const { knowledge, addKnowledge, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showOutdated, setShowOutdated] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'Technical', description: '', content: '', tags: '' });

  const filtered = knowledge.filter(k => {
    const matchesSearch = k.title.toLowerCase().includes(search.toLowerCase()) || k.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || k.category === categoryFilter;
    const matchesOutdated = !showOutdated || k.isOutdated;
    return matchesSearch && matchesCategory && matchesOutdated;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addKnowledge({
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      author: currentUser.name,
      isOutdated: false,
    });
    setForm({ title: '', category: 'Technical', description: '', content: '', tags: '' });
    setShowAdd(false);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Knowledge Vault</h1>
          <p className="text-sm text-slate-400">{knowledge.length} articles stored</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="btn-gradient flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium cursor-pointer">
          <Plus className="w-4 h-4" /> Add Knowledge
        </button>
      </div>

      <div className="glass-card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search knowledge articles..."
            className="input-glass w-full pl-9 pr-4 py-2.5 text-sm" />
        </div>
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
          className="input-glass px-3 py-2.5 text-sm cursor-pointer">
          <option>All</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={() => setShowOutdated(!showOutdated)}
          className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
          style={showOutdated ? { background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#fcd34d' } : { background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.2)', color: '#94a3b8' }}>
          <AlertCircle className="w-4 h-4" /> Outdated
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((k, idx) => (
          <div key={k.id} className="glass-card overflow-hidden animate-fade-in"
            style={{ animationDelay: `${idx * 50}ms`, borderColor: k.isOutdated ? 'rgba(245,158,11,0.3)' : undefined }}>
            <div className="px-5 py-4 cursor-pointer transition-colors hover:bg-white/[0.03]" onClick={() => setExpanded(expanded === k.id ? null : k.id)}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-slate-200">{k.title}</h3>
                    {k.isOutdated && <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(245,158,11,0.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,0.3)' }}>Needs Review</span>}
                  </div>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-1">{k.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {k.updatedAt}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {k.views} views</span>
                    <span className="flex items-center gap-1"><History className="w-3 h-3" /> v{k.version}</span>
                    <span>by {k.author}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge>{k.category}</Badge>
                  {expanded === k.id ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </div>
              </div>
            </div>
            {expanded === k.id && (
              <div className="px-5 pb-5" style={{ borderTop: '1px solid rgba(59,130,246,0.1)' }}>
                <div className="mt-4 rounded-xl p-4 text-sm text-slate-300 whitespace-pre-wrap"
                  style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.1)' }}>
                  {k.content}
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {k.tags.map(t => (
                    <span key={t} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(59,130,246,0.1)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.2)' }}>
                      <Tag className="w-3 h-3" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-50" />
            <p>No knowledge articles found</p>
          </div>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Knowledge Article">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Title</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-glass w-full px-3 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-glass w-full px-3 py-2.5 text-sm">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} required className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Content / Steps</label>
            <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5} required className="input-glass w-full px-3 py-2.5 text-sm resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Tags (comma-separated)</label>
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="e.g. website, deployment, server" className="input-glass w-full px-3 py-2.5 text-sm" />
          </div>
          <button type="submit" className="btn-gradient w-full font-medium py-2.5 rounded-xl cursor-pointer text-sm">Save Knowledge Article</button>
        </form>
      </Modal>
    </div>
  );
}
