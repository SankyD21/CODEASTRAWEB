'use client'

import { Info } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { RequestPanel } from '@/components/request-panel'
import { ResultsPanel, type AnalysisStatus } from '@/components/results-panel'
import { analyseRequest } from '@/lib/analysis'
import { mockRequest } from '@/lib/mock'
import type { AnalysisResult } from '@/lib/schema'

export function BriefReadyApp() {
  const [requestText, setRequestText] = useState(mockRequest)
  const [status, setStatus] = useState<AnalysisStatus>('idle')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeQuote, setActiveQuote] = useState<string | null>(null)
  const [analysisId, setAnalysisId] = useState(0)
  const latestRun = useRef(0)

  const runAnalysis = useCallback(async () => {
    const runId = ++latestRun.current
    setStatus('loading')
    setError(null)
    try {
      const next = await analyseRequest(requestText)
      if (runId !== latestRun.current) return
      setResult(next)
      setAnalysisId(runId)
      setStatus('success')
    } catch (err) {
      if (runId !== latestRun.current) return
      setError(err instanceof Error ? err.message : 'Something went wrong while analysing the request.')
      setStatus('error')
    }
  }, [requestText])

  return (
    <div className="flex flex-col">
      <div
        role="note"
        className="flex items-center justify-center gap-2 border-b border-primary/25 bg-accent px-4 py-2 text-center text-sm text-accent-foreground"
      >
        <Info className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>AI results are drafts for human review.</span>
      </div>

      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:px-6">
          <h1 className="text-lg font-semibold tracking-tight">Analyse a request</h1>
          <p className="text-sm text-muted-foreground">
            {"See what's confirmed, unclear, or missing before you quote."}
          </p>
        </div>
      </header>

      <main id="main" className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8 lg:py-8">
        <RequestPanel
          value={requestText}
          onChange={setRequestText}
          onAnalyse={runAnalysis}
          isLoading={status === 'loading'}
          activeQuote={activeQuote}
        />
        <ResultsPanel
          status={status}
          result={result}
          error={error}
          onRetry={runAnalysis}
          requestText={requestText}
          analysisId={analysisId}
          onActiveQuoteChange={setActiveQuote}
        />
      </main>
    </div>
  )
}
