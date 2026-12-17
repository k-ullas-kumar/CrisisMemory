import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const NODE_COLORS = {
  knowledge: { bg: 'rgba(59,130,246,0.15)', border: '#3b82f6', text: '#93c5fd', glow: 'rgba(59,130,246,0.3)' },
  incident: { bg: 'rgba(245,158,11,0.15)', border: '#f59e0b', text: '#fcd34d', glow: 'rgba(245,158,11,0.3)' },
  handover: { bg: 'rgba(139,92,246,0.15)', border: '#8b5cf6', text: '#c4b5fd', glow: 'rgba(139,92,246,0.3)' },
};

const EDGE_COLORS = {
  'related-incident': '#ef4444',
  'handover': '#8b5cf6',
  'similar-incident': '#f59e0b',
  'related-context': '#475569',
};

export default function KnowledgeMap() {
  const { knowledge, incidents, handovers, connections } = useApp();
  const svgRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [dimensions, setDimensions] = useState({ w: 900, h: 600 });

  useEffect(() => {
    const updateDims = () => {
      const container = svgRef.current?.parentElement;
      if (container) setDimensions({ w: Math.max(container.clientWidth - 2, 600), h: 550 });
    };
    updateDims();
    window.addEventListener('resize', updateDims);
    return () => window.removeEventListener('resize', updateDims);
  }, []);

  const allItems = [
    ...knowledge.map(k => ({ name: k.title, type: 'knowledge', category: k.category })),
    ...incidents.map(i => ({ name: i.title, type: 'incident', severity: i.severity })),
    ...handovers.map(h => ({ name: h.title, type: 'handover', status: h.status })),
  ];

  const nodeMap = {};
  const { w, h } = dimensions;
  const cx = w / 2, cy = h / 2;

  allItems.forEach((item, i) => {
    const angle = (2 * Math.PI * i) / allItems.length - Math.PI / 2;
    const radius = Math.min(w, h) * 0.35;
    nodeMap[item.name] = { ...item, x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });

  const edges = connections.filter(c => nodeMap[c.source] && nodeMap[c.target]);

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold theme-text">Knowledge Connection Map</h1>
        <p className="text-sm theme-text-secondary">Visualize relationships between knowledge, incidents, and handovers</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        {[
          { label: 'Knowledge', color: NODE_COLORS.knowledge.border },
          { label: 'Incident', color: NODE_COLORS.incident.border },
          { label: 'Handover', color: NODE_COLORS.handover.border },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-2 text-sm text-slate-400">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color, boxShadow: `0 0 8px ${l.color}50` }} /> {l.label}
          </div>
        ))}
        <div className="w-px h-5 self-center" style={{ background: 'rgba(59,130,246,0.2)' }} />
        {[
          { label: 'Related Incident', color: EDGE_COLORS['related-incident'] },
          { label: 'Handover', color: EDGE_COLORS['handover'] },
          { label: 'Similar', color: EDGE_COLORS['similar-incident'] },
          { label: 'Context', color: EDGE_COLORS['related-context'] },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-2 text-sm text-slate-400">
            <div className="w-5 h-0.5" style={{ backgroundColor: l.color }} /> {l.label}
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <svg ref={svgRef} viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h, background: 'rgba(15,23,42,0.5)' }}>
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {edges.map((e, i) => {
            const s = nodeMap[e.source];
            const t = nodeMap[e.target];
            const isHighlighted = hoveredNode === e.source || hoveredNode === e.target;
            return (
              <line key={i}
                x1={s.x} y1={s.y} x2={t.x} y2={t.y}
                stroke={EDGE_COLORS[e.type] || '#334155'}
                strokeWidth={isHighlighted ? 2.5 : 1.5}
                strokeDasharray={e.type === 'related-context' ? '5,5' : 'none'}
                opacity={hoveredNode ? (isHighlighted ? 1 : 0.1) : 0.5}
                filter={isHighlighted ? 'url(#glow)' : undefined}
              />
            );
          })}

          {Object.entries(nodeMap).map(([name, node]) => {
            const colors = NODE_COLORS[node.type];
            const isHovered = hoveredNode === name;
            const isConnected = hoveredNode && edges.some(e => (e.source === hoveredNode && e.target === name) || (e.target === hoveredNode && e.source === name));
            const dimmed = hoveredNode && !isHovered && !isConnected;
            const shortName = name.length > 25 ? name.slice(0, 24) + '…' : name;

            return (
              <g key={name}
                onMouseEnter={() => setHoveredNode(name)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ cursor: 'pointer', opacity: dimmed ? 0.15 : 1, transition: 'opacity 0.3s' }}>
                <rect
                  x={node.x - 90} y={node.y - 18} width={180} height={36} rx={10}
                  fill={colors.bg} stroke={colors.border} strokeWidth={isHovered ? 2.5 : 1.5}
                  filter={isHovered ? 'url(#glow)' : undefined}
                />
                <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={colors.text} fontSize={11} fontWeight={600} fontFamily="system-ui">
                  {shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {hoveredNode && nodeMap[hoveredNode] && (
        <div className="mt-4 glass-card p-4 animate-fade-in">
          <h3 className="text-sm font-semibold text-white">{hoveredNode}</h3>
          <p className="text-xs text-slate-400 mt-1 capitalize">Type: {nodeMap[hoveredNode].type}</p>
          <p className="text-xs text-slate-500">
            Connected to: {edges.filter(e => e.source === hoveredNode || e.target === hoveredNode)
              .map(e => e.source === hoveredNode ? e.target : e.source).join(', ') || 'None'}
          </p>
        </div>
      )}
    </div>
  );
}
