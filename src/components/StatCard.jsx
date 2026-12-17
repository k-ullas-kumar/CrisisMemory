export default function StatCard({ icon: Icon, label, value, color = 'blue', sub }) {
  const gradients = {
    blue: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    purple: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
    amber: 'linear-gradient(135deg, #d97706, #f59e0b)',
    emerald: 'linear-gradient(135deg, #059669, #10b981)',
    rose: 'linear-gradient(135deg, #e11d48, #f43f5e)',
    cyan: 'linear-gradient(135deg, #0891b2, #06b6d4)',
  };

  const glows = {
    blue: 'rgba(59,130,246,0.2)',
    purple: 'rgba(139,92,246,0.2)',
    amber: 'rgba(245,158,11,0.2)',
    emerald: 'rgba(16,185,129,0.2)',
    rose: 'rgba(244,63,94,0.2)',
    cyan: 'rgba(6,182,212,0.2)',
  };

  return (
    <div className="glass-card glass-card-shimmer p-5 flex items-start gap-4 group cursor-default animate-fade-in"
      onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 32px ${glows[color]}`}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
      <div className="p-3 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110 animate-breathe"
        style={{ background: gradients[color] }}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-2xl font-bold theme-text">{value}</p>
        <p className="text-sm theme-text-secondary">{label}</p>
        {sub && <p className="text-xs theme-text-muted mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
