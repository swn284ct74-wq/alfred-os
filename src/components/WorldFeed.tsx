import { useState, useEffect } from 'react'
import { Globe, ChevronRight } from 'lucide-react'

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || 'd6f3480e142b491d9ca386ab642508eb'

interface NewsItem {
  title: string
  category: string
  source: string
  time: string
  url: string
  summary: string
}

const MOCK_NEWS: NewsItem[] = [
  {
    title: 'NVIDIA releases Ising — Open Quantum AI Model Family',
    category: 'TECH',
    source: 'TechCrunch',
    time: '2h ago',
    url: '#',
    summary: 'NVIDIA dropped Ising, the first open quantum AI model family for hybrid quantum-classical systems.',
  },
  {
    title: 'Anthropic in talks for $800B valuation funding round',
    category: 'BUSINESS',
    source: 'Reuters',
    time: '4h ago',
    url: '#',
    summary: 'Anthropic is reportedly in discussions for a new round valuing the AI company at $800 billion.',
  },
  {
    title: 'Oil eases as ceasefire talks advance in Middle East',
    category: 'MARKETS',
    source: 'Bloomberg',
    time: '6h ago',
    url: '#',
    summary: 'Crude oil fell 2% as ceasefire negotiations show progress, easing supply concerns.',
  },
  {
    title: 'Google DeepMind releases Gemini Robotics-ER 1.6',
    category: 'TECH',
    source: 'The Verge',
    time: '5h ago',
    url: '#',
    summary: 'Gemini Robotics-ER 1.6 ships with enhanced embodied reasoning across robotics platforms.',
  },
]

const CATEGORIES = ['ALL', 'TECH', 'MARKETS', 'WORLD']

export default function WorldFeed() {
  const [news, setNews] = useState(MOCK_NEWS)
  const [category, setCategory] = useState('ALL')
  const [expanded, setExpanded] = useState<number | null>(null)

  const fetchNews = async () => {
    try {
      const res = await fetch(
        `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=5&apiKey=${NEWS_API_KEY}`
      )
      const data = await res.json()
      if (data.articles) {
        setNews(data.articles.map((a: { title: string; source: { name: string }; publishedAt: string; description: string; url: string }) => ({
          title: a.title,
          category: 'TECH',
          source: a.source?.name || 'News',
          time: a.publishedAt ? new Date(a.publishedAt).toLocaleTimeString('en-NZ', { hour: '2-digit', minute: '2-digit' }) : 'now',
          url: a.url,
          summary: a.description || '',
        })))
      }
    } catch {
      // keep mock
    }
  }

  useEffect(() => {
    fetchNews()
    const interval = setInterval(fetchNews, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const filtered = category === 'ALL' ? news : news.filter(n => n.category === category)

  return (
    <div className="panel rounded-lg flex flex-col overflow-hidden scan-effect">
      <div className="panel-header">
        <Globe size={12} />
        <span>World Feed</span>
        <div className="ml-auto flex gap-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="px-2 py-0.5 rounded text-xs font-mono transition-all"
              style={{
                backgroundColor: category === cat ? 'var(--accent)' : 'transparent',
                color: category === cat ? '#060a0f' : 'var(--secondary)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filtered.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="w-full text-left p-2 rounded transition-colors hover:bg-white/5"
            >
              <div className="flex items-start gap-2">
                <span style={{ color: 'var(--accent)' }}>◆</span>
                <div className="flex-1">
                  <p className="text-xs leading-snug" style={{ color: 'var(--text)' }}>{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ backgroundColor: 'var(--accent-dim)', color: 'var(--accent)' }}>
                      {item.category}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--secondary)' }}>{item.source}</span>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>· {item.time}</span>
                  </div>
                </div>
                <ChevronRight size={12} style={{ color: 'var(--muted)', transform: expanded === i ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
              </div>
            </button>
            {expanded === i && (
              <div className="ml-5 p-2 text-xs leading-relaxed rounded" style={{ backgroundColor: 'var(--panel)', color: 'var(--secondary)' }}>
                {item.summary}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-2 border-t text-center" style={{ borderColor: 'var(--border)' }}>
        <span className="text-xs font-mono" style={{ color: 'var(--secondary)' }}>
          ◆ LIVE FEED — AUTO-REFRESHES EVERY 10 MIN
        </span>
      </div>
    </div>
  )
}