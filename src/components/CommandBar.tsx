import { useState } from 'react'
import { Mic, Send } from 'lucide-react'

interface CommandBarProps {
  onSend: (message: string) => void
}

export default function CommandBar({ onSend }: CommandBarProps) {
  const [input, setInput] = useState('')
  const [voiceActive, setVoiceActive] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return
    onSend(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="px-3 pb-2">
      <div
        className="flex items-center gap-2 p-3 rounded-lg bracket-focus"
        style={{ backgroundColor: 'var(--panel)', border: '1px solid var(--border)' }}
      >
        <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>◆</span>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What would you like me to do, Josh?"
          className="flex-1 bg-transparent text-sm outline-none"
          style={{ color: 'var(--text)', fontFamily: "'Inter', sans-serif" }}
        />
        <button
          onClick={() => setVoiceActive(!voiceActive)}
          className="p-2 rounded-lg transition-all"
          style={{
            backgroundColor: voiceActive ? 'var(--accent)' : 'var(--accent-dim)',
            color: voiceActive ? '#060a0f' : 'var(--accent)',
          }}
          title="Voice input (WIP)"
        >
          <Mic size={14} />
        </button>
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all text-xs font-semibold"
          style={{
            backgroundColor: input.trim() ? 'var(--accent)' : 'var(--muted)',
            color: input.trim() ? '#060a0f' : 'var(--secondary)',
          }}
        >
          <Send size={12} />
          EXECUTE
        </button>
      </div>
    </div>
  )
}