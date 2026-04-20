import { useState, useEffect } from 'react'
import { TrendingUp, RefreshCw } from 'lucide-react'

const FINNHUB_KEY = import.meta.env.VITE_FINNHUB_API_KEY || 'd7i3rshr01qu8vfn8tp0'

const STOCKS = [
  { symbol: 'IREN', name: 'Iris Energy', avgCost: 40.01, shares: 11 },
  { symbol: 'BABA', name: 'Alibaba', avgCost: 126.24, shares: 1 },
  { symbol: 'BIDU', name: 'Baidu', avgCost: 115.53, shares: 2 },
  { symbol: 'NVDA', name: 'NVIDIA', avgCost: 188.19, shares: 0.1126 },
]

const CRYPTO = [
  { coingeckoId: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
  { coingeckoId: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
  { coingeckoId: 'solana', symbol: 'SOL', name: 'Solana' },
  { coingeckoId: 'bittensor', symbol: 'TAO', name: 'Bittensor' },
  { coingeckoId: 'sui', symbol: 'SUI', name: 'Sui' },
]

interface PriceItem {
  symbol: string
  name: string
  price: number
  change: number
  changePct: number
  type: 'stock' | 'crypto'
  shares?: number
}

const MOCK_STOCKS: PriceItem[] = [
  { symbol: 'IREN', name: 'Iris Energy', price: 47.87, change: 1.45, changePct: 3.12, type: 'stock', shares: 11 },
  { symbol: 'BABA', name: 'Alibaba', price: 141.01, change: -0.89, changePct: -0.63, type: 'stock', shares: 1 },
  { symbol: 'BIDU', name: 'Baidu', price: 125.97, change: 2.34, changePct: 1.89, type: 'stock', shares: 2 },
  { symbol: 'NVDA', name: 'NVIDIA', price: 201.68, change: -1.52, changePct: -0.75, type: 'stock', shares: 0.1126 },
]

const MOCK_CRYPTO: PriceItem[] = [
  { symbol: 'BTC', name: 'Bitcoin', price: 128420, change: -1052, changePct: -0.81, type: 'crypto' },
  { symbol: 'ETH', name: 'Ethereum', price: 3948, change: 48.5, changePct: 1.24, type: 'crypto' },
  { symbol: 'SOL', name: 'Solana', price: 228.4, change: 6.95, changePct: 3.14, type: 'crypto' },
  { symbol: 'TAO', name: 'Bittensor', price: 688.2, change: -14.8, changePct: -2.1, type: 'crypto' },
  { symbol: 'SUI', name: 'Sui', price: 2.14, change: 0.038, changePct: 1.81, type: 'crypto' },
]

function fmt(n: number, decimals = 2) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

export default function PortfolioPanel() {
  const [stocks, setStocks] = useState(MOCK_STOCKS)
  const [crypto, setCrypto] = useState(MOCK_CRYPTO)
  const [loading, setLoading] = useState(false)

  const fetchPrices = async () => {
    setLoading(true)
    try {
      const quotes = await Promise.all(
        STOCKS.map(s =>
          fetch(`https://finnhub.io/api/v1/quote?symbol=${s.symbol}&token=${FINNHUB_KEY}`)
            .then(r => r.json()).catch(() => ({}))
        )
      )
      setStocks(prev => prev.map((s, i) => {
        const q = quotes[i]
        return q && q.c ? { ...s, price: q.c, change: q.d || 0, changePct: q.dp || 0 } : s
      }))
    } catch {}

    try {
      const ids = CRYPTO.map(c => c.coingeckoId).join(',')
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`)
      const data = await res.json()
      setCrypto(prev => prev.map((c, i) => {
        const id = CRYPTO[i].coingeckoId
        const d = data[id]
        return d ? { ...c, price: d.usd, change: d.usd_24h_change || 0, changePct: d.usd_24h_change || 0 } : c
      }))
    } catch {}

    setLoading(false)
  }

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const totalStockValue = stocks.reduce((sum, s) => sum + s.price * (s.shares || 1), 0)
  const allItems = [...stocks, ...crypto]

  return (
    <div className="panel rounded-lg flex flex-col overflow-hidden">
      <div className="panel-header">
        <TrendingUp size={12} />
        <span>Portfolio</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono text-xs" style={{ color: 'var(--text)' }}>{fmt(totalStockValue, 0)}</span>
          <button onClick={fetchPrices} className={`p-1 rounded ${loading ? 'animate-spin' : ''}`} style={{ color: 'var(--secondary)' }}>
            <RefreshCw size={10} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {allItems.map(item => {
          const up = item.changePct >= 0
          return (
            <div key={item.symbol} className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: up ? 'var(--success)' : 'var(--danger)' }} />
                <div>
                  <span className="font-mono text-xs font-semibold" style={{ color: 'var(--text)' }}>{item.symbol}</span>
                  <span className="text-xs ml-1" style={{ color: 'var(--secondary)' }}>{item.name}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  {item.type === 'crypto' ? fmt(item.price, item.price < 10 ? 4 : 0) : fmt(item.price, item.price >= 100 ? 0 : 2)}
                </div>
                <div className="font-mono text-xs" style={{ color: up ? 'var(--success)' : 'var(--danger)' }}>
                  {up ? '+' : ''}{item.changePct.toFixed(2)}%
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="p-2 border-t text-center" style={{ borderColor: 'var(--border)' }}>
        <span className="text-xs font-mono" style={{ color: 'var(--accent)' }}>◆ LIVE PRICES — 5 MIN REFRESH</span>
      </div>
    </div>
  )
}