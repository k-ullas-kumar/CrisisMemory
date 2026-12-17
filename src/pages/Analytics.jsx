import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/seedData';
import { TrendingUp, Eye, AlertTriangle, FileText } from 'lucide-react';
import StatCard from '../components/StatCard';

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#10b981'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg text-xs" style={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(59,130,246,0.2)', color: '#e2e8f0' }}>
      <p className="font-medium">{label || payload[0].name}</p>
      <p style={{ color: '#93c5fd' }}>{payload[0].dataKey}: {payload[0].value}</p>
    </div>
  );
};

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

  const contributionData = users.map(u => ({ name: u.name.split(' ')[0], score: u.contributionScore }));

  const totalViews = knowledge.reduce((sum, k) => sum + k.views, 0);
  const outdatedCount = knowledge.filter(k => k.isOutdated).length;
  const resolvedCount = incidents.filter(i => i.status === 'Resolved').length;

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold theme-text">Analytics Dashboard</h1>
        <p className="text-sm theme-text-secondary">Institutional memory insights and metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={FileText} label="Total Articles" value={knowledge.length} color="blue" />
        <StatCard icon={Eye} label="Total Views" value={totalViews.toLocaleString()} color="cyan" />
        <StatCard icon={AlertTriangle} label="Incidents Resolved" value={`${resolvedCount}/${incidents.length}`} color="emerald" />
        <StatCard icon={TrendingUp} label="Knowledge Gaps" value={outdatedCount} color="amber" sub="Outdated articles" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold theme-text mb-4">Knowledge by Category</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} allowDecimals={false} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="url(#blueGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold theme-text mb-4">Incidents by Severity</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={severityData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#475569' }}
                stroke="rgba(15,23,42,0.8)" strokeWidth={2}>
                {severityData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold theme-text mb-4">Most Viewed Articles</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={topViewed} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <YAxis dataKey="name" type="category" width={160} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" fill="url(#purpleGrad)" radius={[0, 6, 6, 0]} />
              <defs>
                <linearGradient id="purpleGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6d28d9" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold theme-text mb-4">Contribution Scores</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={contributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(59,130,246,0.1)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={{ stroke: 'rgba(59,130,246,0.15)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" fill="url(#greenGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
