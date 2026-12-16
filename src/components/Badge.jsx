const styles = {
  Critical: 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-green-100 text-green-700',
  Resolved: 'bg-emerald-100 text-emerald-700',
  Active: 'bg-blue-100 text-blue-700',
  'Pending Review': 'bg-amber-100 text-amber-700',
  Archived: 'bg-slate-100 text-slate-600',
  Completed: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  Technical: 'bg-indigo-100 text-indigo-700',
  Administrative: 'bg-purple-100 text-purple-700',
  Academic: 'bg-cyan-100 text-cyan-700',
  'Event Management': 'bg-pink-100 text-pink-700',
  Infrastructure: 'bg-teal-100 text-teal-700',
  HR: 'bg-rose-100 text-rose-700',
};

export default function Badge({ children }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${styles[children] || 'bg-slate-100 text-slate-600'}`}>
      {children}
    </span>
  );
}
