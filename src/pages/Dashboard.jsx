import { Database, AlertTriangle, ArrowRightLeft, Users, Clock, AlertCircle, TrendingUp, Eye, Activity, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { knowledge, incidents, handovers, users, currentUser } = useApp();

  const outdatedCount = knowledge.filter(k => k.isOutdated).length;
  const criticalIncidents = incidents.filter(i => i.severity === 'Critical').length;
  const recentKnowledge = [...knowledge].sort((a, b) => b.updatedAt?.localeCompare(a.updatedAt)).slice(0, 5);
  const recentIncidents = [...incidents].sort((a, b) => b.dateReported?.localeCompare(a.dateReported)).slice(0, 3);
  const totalViews = knowledge.reduce((sum, k) => sum + k.views, 0);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold theme-text">
            Welcome back, <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #60a5fa, #a78bfa)' }}>{currentUser.name.split(' ')[0]}</span>
          </h1>
          <Sparkles className="w-6 h-6 text-cyan-400 animate-float" />
        </div>
        <p className="theme-text-secondary">Here's your institutional knowledge overview</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Database} label="Knowledge Articles" value={knowledge.length} color="blue" />
        <StatCard icon={AlertTriangle} label="Incidents Recorded" value={incidents.length} color="amber" sub={`${criticalIncidents} critical`} />
        <StatCard icon={ArrowRightLeft} label="Handovers" value={handovers.length} color="purple" />
        <StatCard icon={AlertCircle} label="Outdated Articles" value={outdatedCount} color="rose" sub="Need review" />
      </div>

      {/* Alert Banner */}
      {outdatedCount > 0 && (
        <div className="mb-8 p-4 rounded-xl flex items-start gap-3 animate-fade-in"
          style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(239,68,68,0.05))', border: '1px solid rgba(245,158,11,0.2)' }}>
          <div className="p-2 rounded-lg shrink-0" style={{ background: 'rgba(245,158,11,0.2)' }}>
            <Clock className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-amber-300">Outdated Knowledge Alert</p>
            <p className="text-sm text-amber-400/80 mt-0.5">
              {outdatedCount} article{outdatedCount > 1 ? 's need' : ' needs'} verification.
              <Link to="/vault" className="underline ml-1 font-medium text-amber-300 hover:text-amber-200 transition-colors">Review now</Link>
            </p>
          </div>
        </div>
      )}

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: '#06b6d4' },
          { label: 'Team Members', value: users.length, icon: Users, color: '#8b5cf6' },
          { label: 'Active Incidents', value: incidents.filter(i => i.status === 'Active').length, icon: Activity, color: '#f59e0b' },
          { label: 'Resolved', value: incidents.filter(i => i.status === 'Resolved').length, icon: TrendingUp, color: '#10b981' },
        ].map((s, i) => (
          <div key={i} className="glass-card p-4 flex items-center gap-3 group cursor-default">
            <s.icon className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: s.color }} />
            <div>
              <p className="text-lg font-bold theme-text">{s.value}</p>
              <p className="text-xs theme-text-muted">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Knowledge */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <h2 className="font-semibold theme-text flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-400" /> Recent Knowledge
            </h2>
            <Link to="/vault" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View all</Link>
          </div>
          <div>
            {recentKnowledge.map((k, idx) => (
              <div key={k.id} className="px-5 py-3.5 transition-all hover-glow cursor-default animate-fade-in"
                style={{ animationDelay: `${idx * 80}ms`, borderBottom: '1px solid var(--border-subtle)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium theme-text truncate">{k.title}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Badge>{k.category}</Badge>
                      <span className="text-xs theme-text-muted">by {k.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs theme-text-muted shrink-0">
                    <Eye className="w-3.5 h-3.5" /> {k.views}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Incidents */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <h2 className="font-semibold theme-text flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Recent Incidents
            </h2>
            <Link to="/incidents" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View all</Link>
          </div>
          <div>
            {recentIncidents.map((inc, idx) => (
              <div key={inc.id} className="px-5 py-3.5 transition-all hover-glow cursor-default animate-fade-in"
                style={{ animationDelay: `${idx * 80}ms`, borderBottom: '1px solid var(--border-subtle)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium theme-text truncate">{inc.title}</p>
                    <p className="text-xs theme-text-muted mt-1 line-clamp-1">{inc.description}</p>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <Badge>{inc.severity}</Badge>
                    <Badge>{inc.status}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Contributors */}
      <div className="mt-6 glass-card overflow-hidden">
        <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <h2 className="font-semibold theme-text">Top Contributors</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {users.sort((a, b) => b.contributionScore - a.contributionScore).map((u, idx) => (
            <div key={u.id} className="flex items-center gap-3 p-3 rounded-xl transition-all group cursor-default glass-card-interactive hover-glow animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="relative">
                <div className="w-10 h-10 rounded-full avatar-gradient flex items-center justify-center text-sm font-bold text-white">
                  {u.avatar}
                </div>
                {idx < 3 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: idx === 0 ? 'linear-gradient(135deg, #f59e0b, #eab308)' : idx === 1 ? 'linear-gradient(135deg, #94a3b8, #cbd5e1)' : 'linear-gradient(135deg, #d97706, #b45309)' }}>
                    {idx + 1}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium theme-text truncate">{u.name}</p>
                <div className="flex items-center gap-1 text-xs theme-text-muted">
                  <TrendingUp className="w-3 h-3 text-cyan-400" /> {u.contributionScore} pts
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
