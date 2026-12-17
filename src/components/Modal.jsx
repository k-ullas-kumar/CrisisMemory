import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} max-h-[90vh] overflow-y-auto rounded-2xl animate-scale-in glass-dropdown`}
        style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}>
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)' }} />
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 rounded-t-2xl glass-dropdown-header">
          <h2 className="text-lg font-semibold theme-text">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg cursor-pointer transition-colors theme-text-muted hover:text-white"
            style={{ background: 'rgba(59,130,246,0.1)' }}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
