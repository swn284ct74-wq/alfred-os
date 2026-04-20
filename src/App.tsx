import { useState } from 'react'
import Header from './components/Header'
import MissionPanel from './components/MissionPanel'
import PortfolioPanel from './components/PortfolioPanel'
import WorldFeed from './components/WorldFeed'
import CommandBar from './components/CommandBar'
import ChatHistory from './components/ChatHistory'
import ActionDock from './components/ActionDock'
import StatusBar from './components/StatusBar'

export interface ChatMessage {
  id: string
  role: 'user' | 'alfred'
  content: string
  time: Date
}

export interface PriceData {
  symbol: string
  name: string
  price: number
  change: number
  changePct: number
  type: 'stock' | 'crypto'
}

export interface NewsItem {
  title: string
  category: string
  source: string
  time: string
  summary: string
}

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isAlfredTyping, setIsAlfredTyping] = useState(false)

  const handleSend = (msg: string) => {
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: msg, time: new Date() }])
    setIsAlfredTyping(true)
    setTimeout(() => {
      setIsAlfredTyping(false)
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'alfred', content: `Processing: "${msg}" — executing now.`, time: new Date() }])
    }, 1800)
  }

  return (
    <div className="h-screen flex flex-col relative z-10 overflow-hidden">
      <Header />
      <main className="flex-1 overflow-hidden flex flex-col">
        <MissionPanel mission="NYSE monitoring | IREN sell half @ open | NVDA close" nextEvent="1:30 AM NZST" countdown="8h 22m" />
        <div className="flex-1 grid grid-cols-2 gap-3 p-3 overflow-hidden">
          <PortfolioPanel />
          <WorldFeed />
        </div>
        <div className="h-40 overflow-y-auto px-3">
          <ChatHistory messages={messages} isTyping={isAlfredTyping} />
        </div>
        <CommandBar onSend={handleSend} />
        <ActionDock />
      </main>
      <StatusBar />
    </div>
  )
}

export default App