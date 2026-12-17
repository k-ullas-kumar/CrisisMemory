import { useState } from 'react';
import { Search, Database, AlertTriangle, ArrowRightLeft, MessageSquare, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';

const typeIcons = { knowledge: Database, incident: AlertTriangle, handover: ArrowRightLeft };
const typeLabels = { knowledge: 'Knowledge Article', incident: 'Incident Report', handover: 'Handover Record' };

const suggestedQuestions = [
  'How was the college website deployed?',
  'What happened during admission registration?',
  'How to organize the technical fest?',
  'What is the emergency evacuation protocol?',
  'Website crash troubleshooting',
  'Email server outage',
];

export default function SmartSearch() {
  const { searchKnowledge } = useApp();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const doSearch = (q) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setQuery(searchQuery);
    setResults(searchKnowledge(searchQuery));
    setHasSearched(true);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold theme-text">Ask Institutional Memory</h1>
        <p className="text-sm theme-text-secondary">Search across all knowledge, incidents, and handovers</p>
      </div>

      <div className="glass-card p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="text-sm font-medium theme-text-secondary">Ask a question or search for information</span>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && doSearch()}
              placeholder="e.g. How was last year's technical fest website developed?"
              className="input-glass w-full pl-12 pr-4 py-3.5 text-sm"
            />
          </div>
          <button onClick={() => doSearch()}
            className="btn-gradient px-6 rounded-xl cursor-pointer flex items-center gap-2 text-sm font-medium">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>

        {!hasSearched && (
          <div className="mt-4">
            <p className="text-xs text-slate-500 mb-2">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map(q => (
                <button key={q} onClick={() => doSearch(q)}
                  className="text-xs px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  style={{ background: 'rgba(59,130,246,0.1)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.2)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.2)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'; }}>
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {hasSearched && (
        <div>
          <p className="text-sm theme-text-secondary mb-4">
            {results.length} result{results.length !== 1 ? 's' : ''} found for "{query}"
          </p>

          {results.length === 0 ? (
            <div className="text-center py-16 glass-card">
              <Search className="w-12 h-12 mx-auto mb-3 text-slate-600" />
              <p className="text-slate-400">No matching records found</p>
              <p className="text-sm text-slate-500 mt-1">Try different keywords or browse the Knowledge Vault</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((r, idx) => {
                const Icon = typeIcons[r.type];
                return (
                  <div key={r.id} className="glass-card p-5 animate-fade-in" style={{ animationDelay: `${idx * 60}ms` }}>
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl shrink-0" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.15)' }}>
                        <Icon className="w-4 h-4 text-blue-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-slate-200">{r.title}</h3>
                          <span className="text-xs px-2 py-0.5 rounded" style={{ background: 'rgba(100,116,139,0.15)', color: '#94a3b8' }}>{typeLabels[r.type]}</span>
                          {r.category && <Badge>{r.category}</Badge>}
                          {r.severity && <Badge>{r.severity}</Badge>}
                          {r.status && <Badge>{r.status}</Badge>}
                        </div>
                        <p className="text-sm text-slate-400 mt-1">{r.description || r.notes}</p>
                        {r.solution && (
                          <div className="mt-2 p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
                            <p className="text-xs font-semibold mb-0.5" style={{ color: '#6ee7b7' }}>Solution:</p>
                            <p className="text-sm" style={{ color: '#a7f3d0' }}>{r.solution}</p>
                          </div>
                        )}
                        {r.content && (
                          <div className="mt-2 p-3 rounded-xl" style={{ background: 'rgba(15,23,42,0.5)', border: '1px solid rgba(59,130,246,0.1)' }}>
                            <p className="text-sm text-slate-400 line-clamp-3">{r.content}</p>
                          </div>
                        )}
                        {r.tags && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {r.tags.map(t => (
                              <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(59,130,246,0.1)', color: '#93c5fd' }}>{t}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
