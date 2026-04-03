const SYSTEM_PROMPT = `You are an expert senior software engineer performing a thorough code review.
Analyze the provided code and structure your response with these exact sections using ## headings:

## Summary
Brief 2-3 sentence overview of what the code does and its overall quality.

## Issues
List specific problems found (bugs, security issues, performance problems, bad practices). For each issue, mention the approximate line or code snippet. Use **Critical:**, **Warning:**, or **Info:** prefixes.

## Suggestions
Concrete improvements with code examples where helpful. Show before/after when relevant.

## Positives
What the code does well (if anything).

Be specific, actionable, and educational. Use inline code formatting for identifiers and snippets.`

interface StreamCodeReviewOptions {
  apiKey: string
  code: string
  language: string
  onChunk: (chunk: string) => void
  onDone: () => void
  onError: (msg: string) => void
}

export async function streamCodeReview({
  apiKey,
  code,
  language,
  onChunk,
  onDone,
  onError,
}: StreamCodeReviewOptions): Promise<void> {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2048,
        stream: true,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: `Please review this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\``,
          },
        ],
      }),
    })

    if (!response.ok) {
      const err = await response.json()
      throw new Error(err?.error?.message || `API error ${response.status}`)
    }

    const reader = response.body!.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim()
          if (data === '[DONE]') continue
          try {
            const parsed = JSON.parse(data)
            if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
              onChunk(parsed.delta.text)
            }
          } catch { /* non-data SSE lines are not valid JSON — skip silently */ }
        }
      }
    }

    onDone()
  } catch (err) {
    onError(err instanceof Error ? err.message : 'Something went wrong')
  }
}
