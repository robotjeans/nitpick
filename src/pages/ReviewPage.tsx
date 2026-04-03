import { useState, useCallback } from 'react'
import Header from '@/components/Header'
import CodeEditor from '@/components/CodeEditor'
import ReviewPanel from '@/components/ReviewPanel'
import { useStreamingReview } from '@/hooks/useStreamingReview'
import { useReviewStore } from '@/store/reviewStore'

export default function ReviewPage() {
  const { isStreaming } = useReviewStore()
  const { startReview } = useStreamingReview()
  const [leftWidth, setLeftWidth] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMouseDown = useCallback(() => setIsDragging(true), [])
  const handleMouseUp = useCallback(() => setIsDragging(false), [])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    setLeftWidth(Math.min(Math.max(pct, 25), 75))
  }, [isDragging])

  return (
    <div className="flex flex-col h-screen bg-bg">
      <Header onReview={startReview} isStreaming={isStreaming} />

      <div
        className="flex flex-1 overflow-hidden select-none"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Editor pane */}
        <div
          className="flex flex-col border-r border-border overflow-hidden"
          style={{ width: `${leftWidth}%` }}
        >
          <CodeEditor />
        </div>

        {/* Drag handle */}
        <div
          role="separator"
          aria-label="Resize panels"
          aria-orientation="vertical"
          className={`w-1 cursor-col-resize hover:bg-accent/30 transition-colors shrink-0 ${isDragging ? 'bg-accent/40' : 'bg-transparent'}`}
          onMouseDown={handleMouseDown}
        />

        {/* Review pane */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <ReviewPanel />
        </div>
      </div>

      {/* Status bar */}
      <div className="h-5 bg-surface border-t border-border flex items-center px-3 gap-4 shrink-0">
        <span className="text-[10px] font-mono text-muted">AI CodeReview</span>
        <span className="text-[10px] font-mono text-muted">claude-sonnet-4-20250514</span>
        <div className="flex-1" />
        <span className="text-[10px] font-mono text-muted">Drag divider to resize</span>
      </div>
    </div>
  )
}
