import { useReviewStore } from '@/store/reviewStore'

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'go',
  'rust', 'cpp', 'csharp', 'ruby', 'php', 'swift', 'kotlin',
]

interface HeaderProps {
  onReview: () => void
  isStreaming: boolean
}

export default function Header({ onReview, isStreaming }: HeaderProps) {
  const { language, setLanguage, clearApiKey, code } = useReviewStore()

  return (
    <header className="h-12 border-b border-border bg-surface flex items-center px-4 gap-4 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-2">
        <div className="w-6 h-6 border border-accent flex items-center justify-center">
          <span className="text-accent text-[10px] font-mono font-bold">AI</span>
        </div>
        <span className="font-display text-sm font-bold text-text tracking-tight hidden sm:block">CodeReview</span>
      </div>

      <div className="w-px h-5 bg-border" />

      {/* Language selector */}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="bg-bg border border-border text-text-dim text-xs font-mono rounded px-2 py-1 focus:outline-none focus:border-accent cursor-pointer"
        aria-label="Select language"
      >
        {LANGUAGES.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      <div className="flex-1" />

      {/* Review button */}
      <button
        type="button"
        onClick={onReview}
        disabled={isStreaming || !code.trim()}
        className="flex items-center gap-2 bg-accent text-bg font-display font-bold text-xs px-4 py-1.5 rounded transition-all hover:bg-accent-dim disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isStreaming ? (
          <>
            <span className="w-2.5 h-2.5 border border-bg border-t-transparent rounded-full animate-spin" aria-hidden="true" />
            Analyzing...
          </>
        ) : (
          <>
            <span aria-hidden="true">▶</span>
            Review Code
          </>
        )}
      </button>

      {/* API key disconnect */}
      <button
        type="button"
        onClick={clearApiKey}
        aria-label="Disconnect API key"
        className="text-muted hover:text-text-dim text-xs font-mono transition-colors px-1"
      >
        ⏻
      </button>
    </header>
  )
}
