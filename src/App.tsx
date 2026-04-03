import { useReviewStore } from '@/store/reviewStore'
import ApiKeyPage from '@/pages/ApiKeyPage'
import ReviewPage from '@/pages/ReviewPage'

export default function App() {
  const apiKey = useReviewStore((s) => s.apiKey)
  return apiKey ? <ReviewPage /> : <ApiKeyPage />
}
