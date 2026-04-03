import { useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import { useReviewStore } from '@/store/reviewStore'

export default function ReviewPanel() {
  const { reviewText, isStreaming, error, hasReviewed } = useReviewStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current && isStreaming) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [reviewText, isStreaming])

  return (
    <div className="flex flex-col h-full">
      {/* Panel label */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-muted text-xs font-mono">review.md</span>
          {isStreaming && (
            <span className="flex items-center gap-1 text-accent text-[10px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              streaming
            </span>
          )}
          {hasReviewed && !isStreaming && (
            <span className="text-[10px] font-mono text-success opacity-60">✓ done</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4">
        {!reviewText && !error && !isStreaming && <EmptyState />}

        {error && (
          <div className="border border-critical/30 bg-critical/10 rounded p-4 text-critical text-sm font-mono">
            <span className="font-bold">Error: </span>{error}
          </div>
        )}

        {(reviewText || isStreaming) && (
          <div className="review-content">
            <ReactMarkdown>{reviewText}</ReactMarkdown>
            {isStreaming && <span className="cursor-blink text-accent">▋</span>}
          </div>
        )}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center py-16">
      <div className="w-12 h-12 border border-border rounded flex items-center justify-center mb-4 opacity-40">
        <span className="text-2xl">⌥</span>
      </div>
      <p className="text-text-dim text-sm font-body mb-1">No review yet</p>
      <p className="text-muted text-xs font-mono">Paste your code and click Review Code</p>

      <div className="mt-8 grid grid-cols-2 gap-3 max-w-xs w-full">
        {[
          { icon: '🔍', label: 'Bug detection' },
          { icon: '⚡', label: 'Performance tips' },
          { icon: '🔒', label: 'Security issues' },
          { icon: '✨', label: 'Best practices' },
        ].map(({ icon, label }) => (
          <div key={label} className="border border-border rounded p-2.5 flex items-center gap-2">
            <span className="text-sm">{icon}</span>
            <span className="text-text-dim text-xs font-body">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
