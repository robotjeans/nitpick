import { create } from 'zustand'

interface ReviewState {
  apiKey: string
  setApiKey: (key: string) => void
  clearApiKey: () => void

  code: string
  setCode: (code: string) => void

  language: string
  setLanguage: (language: string) => void

  reviewText: string
  isStreaming: boolean
  error: string | null
  hasReviewed: boolean

  appendReview: (chunk: string) => void
  setStreaming: (v: boolean) => void
  setError: (error: string | null) => void
  clearReview: () => void
  setHasReviewed: (v: boolean) => void
}

export const useReviewStore = create<ReviewState>((set) => ({
  // API Key
  apiKey: sessionStorage.getItem('anthropic_key') ?? '',
  setApiKey: (key) => {
    sessionStorage.setItem('anthropic_key', key)
    set({ apiKey: key })
  },
  clearApiKey: () => {
    sessionStorage.removeItem('anthropic_key')
    set({ apiKey: '' })
  },

  // Editor state
  code: `// Paste your code here and click "Review Code"\nfunction calculateTotal(items) {\n  let total = 0\n  for (var i = 0; i < items.length; i++) {\n    total = total + items[i].price * items[i].qty\n  }\n  return total\n}\n\nconst cart = [\n  { name: 'Widget', price: 9.99, qty: 3 },\n  { name: 'Gadget', price: 24.99, qty: 1 }\n]\n\nconsole.log('Total: $' + calculateTotal(cart))\n`,
  setCode: (code) => set({ code }),

  language: 'javascript',
  setLanguage: (language) => set({ language }),

  // Review state
  reviewText: '',
  isStreaming: false,
  error: null,
  hasReviewed: false,

  appendReview: (chunk) => set((state) => ({ reviewText: state.reviewText + chunk })),
  setStreaming: (v) => set({ isStreaming: v }),
  setError: (error) => set({ error }),
  clearReview: () => set({ reviewText: '', error: null, hasReviewed: false }),
  setHasReviewed: (v) => set({ hasReviewed: v }),
}))
