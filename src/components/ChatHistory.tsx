import type { ChatMessage } from '../App'

interface ChatHistoryProps {
  messages: ChatMessage[]
  isTyping: boolean
}

export default function ChatHistory({ messages, isTyping }: ChatHistoryProps) {
  return (
    <div className="space-y-2 py-2">
      {messages.length === 0 && (
        <div className="text-center py-4">
          <p className="text-xs font-mono" style={{ color: 'var(--secondary)' }}>
            ◆ Ready to receive commands. Type below or use voice input.
          </p>
        </div>
      )}

      {messages.map(msg => (
        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
          <div
            className={`max-w-md px-3 py-2 ${msg.role === 'user' ? 'msg-user' : 'msg-alfred'}`}
          >
            {msg.role === 'alfred' && (
              <div className="text-xs mb-1 font-display tracking-widest" style={{ color: 'var(--accent)' }}>
                ◆ ALFRED
              </div>
            )}
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text)' }}>{msg.content}</p>
            <div className="text-xs mt-1 font-mono" style={{ color: 'var(--muted)' }}>
              {msg.time.toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="flex items-center gap-2 animate-fade-in">
          <span className="font-display text-xs tracking-widest" style={{ color: 'var(--accent)' }}>◆ ALFRED</span>
          <div className="flex gap-1">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-1.5 h-1.5 rounded-full typing-dot" style={{ backgroundColor: 'var(--accent)' }} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}