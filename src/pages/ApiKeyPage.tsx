import { useState } from 'react'
import { useReviewStore } from '@/store/reviewStore'

export default function ApiKeyPage() {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [testing, setTesting] = useState(false)
  const setApiKey = useReviewStore((s) => s.setApiKey)

  const handleSubmit = async () => {
    const key = input.trim()
    if (!key.startsWith('sk-ant-')) {
      setError('Key should start with sk-ant-')
      return
    }
    setTesting(true)
    setError('')
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 5,
          messages: [{ role: 'user', content: 'hi' }],
        }),
      })
      if (res.ok) {
        setApiKey(key)
      } else {
        const data = await res.json()
        setError(data?.error?.message || 'Invalid API key')
      }
    } catch {
      setError('Network error — check your connection')
    }
    setTesting(false)
  }

  return (
    <div className="h-full flex flex-col items-center justify-center bg-bg relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(#00ff9d 1px, transparent 1px), linear-gradient(90deg, #00ff9d 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, #00ff9d, transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 border border-accent flex items-center justify-center" aria-hidden="true">
              <span className="text-accent text-sm font-mono font-bold">AI</span>
            </div>
            <span className="font-display text-xl font-bold text-text tracking-tight">CodeReview</span>
          </div>
          <p className="text-text-dim text-sm font-body">
            AI-powered code analysis, powered by Claude
          </p>
        </div>

        {/* Card */}
        <div className="border border-border bg-surface rounded-lg p-6">
          <h2 className="font-display text-base font-semibold text-text mb-1">Enter your API key</h2>
          <p className="text-text-dim text-xs font-body mb-5 leading-relaxed">
            Your key is stored only in{' '}
            <code className="text-accent text-[11px] bg-bg px-1 py-0.5 rounded">sessionStorage</code>
            {' '}and cleared when you close the tab.
          </p>

          <div className="mb-4">
            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="sk-ant-api03-..."
              aria-label="Anthropic API key"
              autoFocus
              className="w-full bg-bg border border-border rounded px-3 py-2.5 text-sm font-mono text-text placeholder-muted focus:outline-none focus:border-accent transition-colors"
            />
            {error && (
              <p className="mt-2 text-critical text-xs" role="alert">{error}</p>
            )}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!input.trim() || testing}
            className="w-full bg-accent text-bg font-display font-bold text-sm py-2.5 rounded transition-all hover:bg-accent-dim disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {testing ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-3 h-3 border border-bg border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                Verifying...
              </span>
            ) : 'Connect →'}
          </button>
        </div>

        <p className="text-center mt-5 text-text-dim text-xs">
          Don't have a key?{' '}
          <a
            href="https://console.anthropic.com"
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            Get one free at console.anthropic.com
          </a>
        </p>
      </div>
    </div>
  )
}
