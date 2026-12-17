import { useState } from 'react';
import { LifeBuoy, MessageCircle, CheckCircle, Clock, Send, AlertTriangle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/Badge';

export default function HelpCenter() {
  const { helpRequests, respondToHelp, resolveHelpRequest, currentUser } = useApp();
  const [expanded, setExpanded] = useState(null);
  const [responseText, setResponseText] = useState({});
  const [filter, setFilter] = useState('all');

  const filtered = helpRequests.filter(hr => {
    if (filter === 'open') return hr.status === 'open';
    if (filter === 'resolved') return hr.status === 'resolved';
    if (filter === 'mine') return hr.requestedBy === currentUser.name;
    return true;
  });

  const handleRespond = (hrId) => {
    const msg = responseText[hrId]?.trim();
    if (!msg) return;
    respondToHelp(hrId, msg);
    setResponseText(prev => ({ ...prev, [hrId]: '' }));
  };

  const timeAgo = (ts) => {
    const diff = Date.now() - new Date(ts).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold theme-text flex items-center gap-2">
            <LifeBuoy className="w-7 h-7 text-cyan-400" />
            Help Center
          </h1>
          <p className="text-sm theme-text-secondary mt-1">Collaborate and resolve incidents together</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="glass-card-interactive px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="theme-text-secondary">{helpRequests.filter(h => h.status === 'open').length} active requests</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 p-1 mb-6 w-fit rounded-xl glass-card">
        {[
          { id: 'all', label: 'All Requests' },
          { id: 'open', label: 'Open' },
          { id: 'resolved', label: 'Resolved' },
          { id: 'mine', label: 'My Requests' },
        ].map(tab => (
          <button key={tab.id} onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${filter === tab.id ? 'btn-gradient' : 'theme-text-secondary hover-glow'}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 glass-card">
          <LifeBuoy className="w-16 h-16 mx-auto mb-4 text-slate-600 animate-float" />
          <p className="theme-text text-lg font-medium">No help requests yet</p>
          <p className="text-sm theme-text-secondary mt-1">When someone needs help on an incident, requests will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((hr, idx) => (
            <div key={hr.id} className="glass-card overflow-hidden animate-fade-in group" style={{ animationDelay: `${idx * 60}ms` }}>
              {/* Header */}
              <div className="px-5 py-4 cursor-pointer transition-all hover-glow" onClick={() => setExpanded(expanded === hr.id ? null : hr.id)}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 avatar-gradient">
                      {hr.requestedByAvatar}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold theme-text">{hr.incidentTitle}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${hr.status === 'open'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          }`}>
                          {hr.status === 'open' ? 'Needs Help' : 'Resolved'}
                        </span>
                      </div>
                      <p className="text-sm theme-text-secondary mt-1">{hr.message}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs theme-text-muted">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {timeAgo(hr.timestamp)}
                        </span>
                        <span>by {hr.requestedBy}</span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" /> {hr.responses.length} response{hr.responses.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0">
                    {expanded === hr.id ? <ChevronUp className="w-5 h-5 theme-text-muted" /> : <ChevronDown className="w-5 h-5 theme-text-muted" />}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expanded === hr.id && (
                <div className="px-5 pb-5 space-y-4 border-t border-blue-500/10">
                  {/* Responses */}
                  {hr.responses.length > 0 && (
                    <div className="mt-4 space-y-3">
                      <h4 className="text-xs font-semibold uppercase theme-text-muted tracking-wider">Responses</h4>
                      {hr.responses.map(r => (
                        <div key={r.id} className="flex items-start gap-3 p-3 rounded-xl glass-card-interactive">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 avatar-gradient">
                            {r.fromAvatar}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium theme-text">{r.from}</span>
                              <span className="text-xs theme-text-muted">{timeAgo(r.timestamp)}</span>
                            </div>
                            <p className="text-sm theme-text-secondary mt-1">{r.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Input */}
                  {hr.status === 'open' && (
                    <div className="mt-3">
                      <div className="flex gap-2">
                        <input
                          value={responseText[hr.id] || ''}
                          onChange={e => setResponseText(prev => ({ ...prev, [hr.id]: e.target.value }))}
                          onKeyDown={e => e.key === 'Enter' && handleRespond(hr.id)}
                          placeholder="Share your knowledge or suggest a solution..."
                          className="input-glass flex-1 px-4 py-2.5 text-sm"
                        />
                        <button onClick={() => handleRespond(hr.id)}
                          className="btn-gradient px-4 rounded-xl cursor-pointer flex items-center gap-2 text-sm font-medium shrink-0">
                          <Send className="w-4 h-4" /> Reply
                        </button>
                      </div>
                      {hr.requestedBy === currentUser.name && (
                        <button onClick={() => resolveHelpRequest(hr.id)}
                          className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer px-1">
                          <CheckCircle className="w-3.5 h-3.5" /> Mark as resolved
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
