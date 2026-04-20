import { Activity } from 'lucide-react'

interface MissionPanelProps {
  mission: string
  nextEvent: string
  countdown: string
}

export default function MissionPanel({ mission, nextEvent, countdown }: MissionPanelProps) {
  return (
    <div className="mx-3 mt-3 panel rounded-lg p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Activity size={12} style={{ color: 'var(--accent)' }} />
            <span className="font-display text-xs tracking-widest" style={{ color: 'var(--accent)' }}>MISSION STATUS</span>
          </div>
          <div className="h-px w-8" style={{ backgroundColor: 'var(--border)' }} />
          <span className="text-xs font-mono" style={{ color: 'var(--text)' }}>{mission}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs" style={{ color: 'var(--secondary)' }}>NEXT EVENT</div>
            <div className="font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>{nextEvent}</div>
          </div>
          <div className="text-right">
            <div className="text-xs" style={{ color: 'var(--secondary)' }}>COUNTDOWN</div>
            <div className="font-mono text-sm font-semibold" style={{ color: 'var(--warning)' }}>{countdown}</div>
          </div>
        </div>
      </div>
    </div>
  )
}