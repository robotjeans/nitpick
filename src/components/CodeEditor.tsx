import Editor from '@monaco-editor/react'
import { useReviewStore } from '@/store/reviewStore'

const LANG_MAP: Record<string, string> = {
  javascript: 'javascript',
  typescript: 'typescript',
  python: 'python',
  java: 'java',
  go: 'go',
  rust: 'rust',
  cpp: 'cpp',
  csharp: 'csharp',
  ruby: 'ruby',
  php: 'php',
  swift: 'swift',
  kotlin: 'kotlin',
}

const EXT_MAP: Record<string, string> = {
  javascript: 'js', typescript: 'ts', python: 'py',
  java: 'java', go: 'go', rust: 'rs', cpp: 'cpp',
  csharp: 'cs', ruby: 'rb', php: 'php', swift: 'swift', kotlin: 'kt',
}

export default function CodeEditor() {
  const { code, setCode, language } = useReviewStore()

  return (
    <div className="flex flex-col h-full">
      {/* Editor label */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-surface">
        <div className="flex gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-critical opacity-60" />
          <div className="w-2.5 h-2.5 rounded-full bg-warning opacity-60" />
          <div className="w-2.5 h-2.5 rounded-full bg-success opacity-60" />
        </div>
        <span className="text-muted text-xs font-mono ml-1">
          {language === 'cpp' ? 'c++' : language}.{EXT_MAP[language] ?? 'txt'}
        </span>
      </div>

      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language={LANG_MAP[language] ?? 'plaintext'}
          value={code}
          onChange={(val) => setCode(val ?? '')}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: '"JetBrains Mono", monospace',
            fontLigatures: true,
            lineHeight: 22,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 16, bottom: 16 },
            renderLineHighlight: 'line',
            cursorStyle: 'line',
            smoothScrolling: true,
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
            },
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            overviewRulerBorder: false,
          }}
        />
      </div>
    </div>
  )
}
