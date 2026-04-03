import { useCallback } from 'react'
import { useReviewStore } from '@/store/reviewStore'
import { streamCodeReview } from '@/services/claudeService'

export function useStreamingReview() {
  const {
    apiKey, code, language,
    appendReview, setStreaming, setError, clearReview, setHasReviewed,
  } = useReviewStore()

  const startReview = useCallback(async () => {
    if (!code.trim()) return
    if (!apiKey) { setError('No API key set'); return }

    clearReview()
    setStreaming(true)

    await streamCodeReview({
      apiKey,
      code,
      language,
      onChunk: appendReview,
      onDone: () => {
        setStreaming(false)
        setHasReviewed(true)
      },
      onError: (msg) => {
        setStreaming(false)
        setError(msg)
      },
    })
  }, [apiKey, code, language, appendReview, setStreaming, setError, clearReview, setHasReviewed])

  return { startReview }
}
