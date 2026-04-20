import { Zap, BarChart2, Search } from 'lucide-react'

interface ActionDockProps {
  onAction?: (action: string) => void
}

const actions = [
  { id: 'execute', icon: Zap, label: 'EXECUTE', desc: 'execute trades & manage portfolio' },
  { id: 'analyse', icon: BarChart2, label: 'ANALYSE', desc: 'analyse market & run scenarios' },
  { id: 'research', icon: Search, label: 'RESEARCH', desc: 'deep dive on any topic' },
]

export default function ActionDock({ onAction }: ActionDockProps) {
  return (
    <div className="px-3 pb-3">
      <div className="flex gap-2">
        {actions.map(({ id, icon: Icon, label, desc }) => (
          <button
            key={id}
            onClick={() => onAction?.(id)}
            className="flex-1 panel rounded-lg p-3 text-center hover:bg-white/5 transition-all group cursor-pointer"
            style={{ borderColor: 'var(--border)' }}
          >
            <Icon size={16} className="mx-auto mb-1" style={{ color: 'var(--accent)' }} />
            <div className="font-display text-xs font-bold tracking-widest mb-0.5" style={{ color: 'var(--text)' }}>
              {label}
            </div>
            <div className="text-xs" style={{ color: 'var(--secondary)' }}>
              {desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}