import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/seedData';
import { TrendingUp, Eye, AlertTriangle, FileText } from 'lucide-react';
import StatCard from '../components/StatCard';

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#10b981'];

export default function Analytics() {
  const { knowledge, incidents, users } = useApp();

  const categoryData = CATEGORIES.map(cat => ({
    name: cat.length > 10 ? cat.slice(0, 10) + '…' : cat,
    count: knowledge.filter(k => k.category === cat).length,
  })).filter(d => d.count > 0);

  const severityData = ['Critical', 'High', 'Medium', 'Low'].map(s => ({
    name: s,
    count: incidents.filter(i => i.severity === s).length,
  })).filter(d => d.count > 0);

  const topViewed = [...knowledge].sort((a, b) => b.views - a.views).slice(0, 5).map(k => ({
    name: k.title.length > 30 ? k.title.slice(0, 29) + '…' : k.title,
    views: k.views,
  }));

  const contributionData = users.map(u => ({
    name: u.name.split(' ')[0],
    score: u.contributionScore,
  }));

  const totalViews = knowledge.reduce((sum, k) => sum + k.views, 0);
  const outdatedCount = knowledge.filter(k => k.isOutdated).length;
  const resolvedCount = incidents.filter(i => i.status === 'Resolved').length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Analytics Dashboard</h1>
        <p className="text-sm text-slate-500">Institutional memory insights and metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={FileText} label="Total Articles" value={knowledge.length} color="blue" />
        <StatCard icon={Eye} label="Total Views" value={totalViews.toLocaleString()} color="cyan" />
        <StatCard icon={AlertTriangle} label="Incidents Resolved" value={`${resolvedCount}/${incidents.length}`} color="emerald" />
        <StatCard icon={TrendingUp} label="Knowledge Gaps" value={outdatedCount} color="amber" sub="Outdated articles" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Knowledge by Category</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Incidents by Severity</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={severityData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {severityData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Most Viewed Articles</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={topViewed} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" width={160} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="views" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Contribution Scores</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={contributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="score" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
