import { useEffect, useState } from 'react'

function summarizeFallback(text: string) {
  // Very small deterministic mock "summary" for demo
  const parts = text.split('.').filter(Boolean)
  return `Summary: ${parts.slice(0, 2).join('. ')}${parts.length > 2 ? '...' : ''}`
}

export function AISummary({ context }: { context: string }) {
  const [summary, setSummary] = useState('Generating summary...')

  useEffect(() => {
    const apiKey = (import.meta as any).env.VITE_OPENAI_API_KEY
    const controller = new AbortController()

    async function run() {
      try {
        if (!apiKey) {
          setSummary(summarizeFallback(context))
          return
        }
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: 'Summarize project updates in 2 concise sentences.' },
              { role: 'user', content: context },
            ],
            temperature: 0.2,
          }),
          signal: controller.signal,
        })
        const json = await res.json()
        const text: string = json.choices?.[0]?.message?.content || summarizeFallback(context)
        setSummary(text)
      } catch (e) {
        setSummary(summarizeFallback(context))
      }
    }

    run()
    return () => controller.abort('route change')
  }, [context])

  return (
    <div className="rounded-2xl border p-4 bg-secondary/40">
      <div className="text-sm font-medium mb-1">AI Summary</div>
      <div className="text-sm opacity-85">{summary}</div>
    </div>
  )
}
