import { useState, useEffect } from 'react'
import { Settings } from 'lucide-react'

export default function Header() {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-NZ', { hour12: false }))
      setDate(now.toLocaleDateString('en-NZ', { weekday: 'short', month: 'short', day: 'numeric' }))
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header
      className="h-12 flex items-center justify-between px-4 border-b"
      style={{ backgroundColor: 'rgba(6, 10, 15, 0.95)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">◆</span>
          <span className="font-display text-sm font-bold tracking-widest" style={{ color: 'var(--accent)' }}>ALFRED OS</span>
        </div>
        <div className="h-4 w-px" style={{ backgroundColor: 'var(--border)' }} />
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full status-dot" style={{ backgroundColor: 'var(--success)' }} />
          <span className="text-xs" style={{ color: 'var(--secondary)' }}>SYSTEM ONLINE</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-mono" style={{ color: 'var(--accent)' }}>◆ AUTONOMOUS MODE</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-mono text-sm font-semibold" style={{ color: 'var(--text)' }}>{time}</div>
          <div className="font-mono text-xs" style={{ color: 'var(--secondary)' }}>{date}</div>
        </div>
        <button className="p-1.5 rounded transition-colors hover:bg-white/5" style={{ color: 'var(--secondary)' }}>
          <Settings size={16} />
        </button>
      </div>
    </header>
  )
}