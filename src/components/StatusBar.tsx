import { Wifi, Activity, Database } from 'lucide-react'

export default function StatusBar() {
  return (
    <div
      className="h-6 flex items-center justify-between px-4 text-xs font-mono border-t"
      style={{
        backgroundColor: 'rgba(6, 10, 15, 0.98)',
        borderColor: 'var(--border)',
        color: 'var(--secondary)',
      }}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <Wifi size={10} style={{ color: 'var(--success)' }} />
          <span>CONNECTED</span>
        </div>
        <div className="flex items-center gap-1">
          <Activity size={10} style={{ color: 'var(--accent)' }} />
          <span>FINNHUB LIVE</span>
        </div>
        <div className="flex items-center gap-1">
          <Database size={10} style={{ color: 'var(--accent)' }} />
          <span>COINGECKO LIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span style={{ color: 'var(--muted)' }}>Alfred OS v1.0</span>
        <span>◆</span>
        <span>AUTONOMOUS</span>
      </div>
    </div>
  )
}