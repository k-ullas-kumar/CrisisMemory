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
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Ask Institutional Memory</h1>
        <p className="text-sm text-slate-500">Search across all knowledge, incidents, and handovers</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-slate-700">Ask a question or search for information</span>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && doSearch()}
              placeholder="e.g. How was last year's technical fest website developed?"
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button onClick={() => doSearch()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl transition-colors cursor-pointer flex items-center gap-2">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>

        {!hasSearched && (
          <div className="mt-4">
            <p className="text-xs text-slate-400 mb-2">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map(q => (
                <button key={q} onClick={() => doSearch(q)}
                  className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors cursor-pointer">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {hasSearched && (
        <div>
          <p className="text-sm text-slate-500 mb-4">
            {results.length} result{results.length !== 1 ? 's' : ''} found for "{query}"
          </p>

          {results.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
              <Search className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p className="text-slate-500">No matching records found</p>
              <p className="text-sm text-slate-400 mt-1">Try different keywords or browse the Knowledge Vault</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map(r => {
                const Icon = typeIcons[r.type];
                return (
                  <div key={r.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-sm transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 shrink-0">
                        <Icon className="w-4 h-4 text-slate-600" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-slate-800">{r.title}</h3>
                          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{typeLabels[r.type]}</span>
                          {r.category && <Badge>{r.category}</Badge>}
                          {r.severity && <Badge>{r.severity}</Badge>}
                          {r.status && <Badge>{r.status}</Badge>}
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{r.description || r.notes}</p>
                        {r.solution && (
                          <div className="mt-2 p-3 bg-emerald-50 rounded-lg">
                            <p className="text-xs font-semibold text-emerald-700 mb-0.5">Solution:</p>
                            <p className="text-sm text-emerald-800">{r.solution}</p>
                          </div>
                        )}
                        {r.content && (
                          <div className="mt-2 p-3 bg-slate-50 rounded-lg">
                            <p className="text-sm text-slate-600 line-clamp-3">{r.content}</p>
                          </div>
                        )}
                        {r.tags && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {r.tags.map(t => (
                              <span key={t} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{t}</span>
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
