import { Database, AlertTriangle, ArrowRightLeft, Users, Clock, AlertCircle, TrendingUp, Eye } from 'lucide-react';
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

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, {currentUser.name.split(' ')[0]}</h1>
        <p className="text-slate-500 text-sm">Here's your institutional knowledge overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Database} label="Knowledge Articles" value={knowledge.length} color="blue" />
        <StatCard icon={AlertTriangle} label="Incidents Recorded" value={incidents.length} color="amber" sub={`${criticalIncidents} critical`} />
        <StatCard icon={ArrowRightLeft} label="Handovers" value={handovers.length} color="purple" />
        <StatCard icon={AlertCircle} label="Outdated Articles" value={outdatedCount} color="rose" sub="Need review" />
      </div>

      {outdatedCount > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
          <Clock className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-amber-800">Outdated Knowledge Alert</p>
            <p className="text-sm text-amber-700 mt-0.5">
              {outdatedCount} article{outdatedCount > 1 ? 's need' : ' needs'} verification.
              <Link to="/vault" className="underline ml-1 font-medium">Review now</Link>
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Knowledge</h2>
            <Link to="/vault" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentKnowledge.map(k => (
              <div key={k.id} className="px-5 py-3.5 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{k.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge>{k.category}</Badge>
                      <span className="text-xs text-slate-400">by {k.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 shrink-0">
                    <Eye className="w-3.5 h-3.5" /> {k.views}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Incidents</h2>
            <Link to="/incidents" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentIncidents.map(i => (
              <div key={i.id} className="px-5 py-3.5 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{i.title}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{i.description}</p>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <Badge>{i.severity}</Badge>
                    <Badge>{i.status}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-800">Top Contributors</h2>
        </div>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {users.sort((a, b) => b.contributionScore - a.contributionScore).map((u, idx) => (
            <div key={u.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">{u.avatar}</div>
                {idx < 3 && <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-xs font-bold text-white">{idx + 1}</div>}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">{u.name}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <TrendingUp className="w-3 h-3" /> {u.contributionScore} pts
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
