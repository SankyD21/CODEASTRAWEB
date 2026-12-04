'use client'

import { RotateCcw, ScanSearch, TriangleAlert } from 'lucide-react'
import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { BriefEditor } from '@/components/brief-editor'
import { ChecklistEditor } from '@/components/checklist-editor'
import { QuestionList } from '@/components/question-list'
import { RequirementCard } from '@/components/requirement-card'
import { Button } from '@/components/ui/button'
import {
  buildChecklist,
  buildDraftBrief,
  decisionToRequirement,
  isQuoteVerified,
} from '@/lib/analysis'
import type { AnalysisResult, RequirementStatus } from '@/lib/schema'
import { STATUS_META } from '@/lib/status'
import { cn } from '@/lib/utils'

export type AnalysisStatus = 'idle' | 'loading' | 'success' | 'error'
type Filter = 'all' | RequirementStatus

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'unclear', label: 'Unclear' },
  { value: 'missing', label: 'Missing' },
]

type ResultsPanelProps = {
  status: AnalysisStatus
  result: AnalysisResult | null
  error: string | null
  onRetry: () => void
  requestText: string
  analysisId: number
  onActiveQuoteChange: (quote: string | null) => void
}

export function ResultsPanel(props: ResultsPanelProps) {
  const { status, result, error, onRetry } = props

  return (
    <section aria-labelledby="results-heading" aria-busy={status === 'loading'} className="flex min-w-0 flex-col gap-5">
      <h2 id="results-heading" className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Analysis
      </h2>

      {status === 'error' && error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex gap-3">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <p className="font-medium text-destructive">Analysis failed</p>
              <p className="text-sm leading-relaxed text-foreground">{error}</p>
            </div>
          </div>
          <Button variant="outline" onClick={onRetry} className="self-start sm:self-center">
            <RotateCcw aria-hidden="true" />
            Retry
          </Button>
        </div>
      )}

      {status === 'loading' ? (
        <ResultsSkeleton />
      ) : result ? (
        <ResultsContent {...props} result={result} />
      ) : (
        status !== 'error' && <EmptyState />
      )}
    </section>
  )
}

function ResultsContent({
  result,
  requestText,
  analysisId,
  onActiveQuoteChange,
}: ResultsPanelProps & { result: AnalysisResult }) {
  const [filter, setFilter] = useState<Filter>('all')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const items = useMemo(
    () => [...result.requirements, ...result.missingDecisions.map(decisionToRequirement)],
    [result],
  )
  const counts = useMemo(
    () => ({
      all: items.length,
      confirmed: items.filter((i) => i.status === 'confirmed').length,
      unclear: items.filter((i) => i.status === 'unclear').length,
      missing: items.filter((i) => i.status === 'missing').length,
    }),
    [items],
  )
  const flaggedCount = items.filter((i) => i.flagged).length
  const visible = filter === 'all' ? items : items.filter((i) => i.status === filter)

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % FILTERS.length,
      ArrowLeft: (index - 1 + FILTERS.length) % FILTERS.length,
      Home: 0,
      End: FILTERS.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = keys[event.key]
    setFilter(FILTERS[next].value)
    tabRefs.current[next]?.focus()
  }

  return (
    <>
      <dl className="grid grid-cols-3 gap-3" aria-label="Summary">
        {(['confirmed', 'unclear', 'missing'] as const).map((key) => {
          const meta = STATUS_META[key]
          const Icon = meta.icon
          return (
            <div key={key} className="flex flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3">
              <dt className={cn('flex items-center gap-1.5 text-xs font-medium', meta.text)}>
                <Icon className="size-3.5" aria-hidden="true" />
                {meta.label}
              </dt>
              <dd className="font-mono text-2xl font-medium tabular-nums">{counts[key]}</dd>
            </div>
          )
        })}
      </dl>
      {flaggedCount > 0 && (
        <p className="-mt-2 flex items-center gap-1.5 text-xs text-destructive">
          <TriangleAlert className="size-3.5" aria-hidden="true" />
          {flaggedCount} {flaggedCount === 1 ? 'item has a quote' : 'items have quotes'} that could not be verified in
          the request.
        </p>
      )}

      <div className="flex flex-col gap-4">
        <div
          role="tablist"
          aria-label="Filter requirements by status"
          className="flex gap-1 overflow-x-auto rounded-lg border border-border bg-card p-1"
        >
          {FILTERS.map((option, index) => {
            const selected = filter === option.value
            return (
              <button
                key={option.value}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`tab-${option.value}`}
                aria-selected={selected}
                aria-controls="requirements-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setFilter(option.value)}
                onKeyDown={(e) => handleTabKeys(e, index)}
                className={cn(
                  'flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50',
                  selected ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {option.label}
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{counts[option.value]}</span>
              </button>
            )
          })}
        </div>

        <div id="requirements-tabpanel" role="tabpanel" aria-labelledby={`tab-${filter}`} className="grid gap-3 md:grid-cols-2">
          {visible.map((item) => (
            <RequirementCard
              key={item.id}
              requirement={item}
              quoteVerified={isQuoteVerified(item, requestText)}
              onActivate={onActiveQuoteChange}
            />
          ))}
          {visible.length === 0 && (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground md:col-span-2">
              No items with this status.
            </p>
          )}
        </div>
      </div>

      <QuestionList decisions={result.missingDecisions} />
      <BriefEditor key={`brief-${analysisId}`} initialBrief={buildDraftBrief(result)} />
      <ChecklistEditor key={`checklist-${analysisId}`} initialItems={buildChecklist(result)} />
    </>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-5 rounded-xl border border-dashed border-border px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
        <ScanSearch className="size-6" aria-hidden="true" />
      </span>
      <div className="flex max-w-sm flex-col gap-1.5">
        <p className="text-balance text-lg font-medium">Nothing analysed yet</p>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {"Paste a client's request and press Analyse. Every requirement will be sorted into one of three buckets:"}
        </p>
      </div>
      <ul className="flex flex-wrap justify-center gap-2">
        {(['confirmed', 'unclear', 'missing'] as const).map((key) => {
          const meta = STATUS_META[key]
          const Icon = meta.icon
          return (
            <li key={key} className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', meta.pill)}>
              <Icon className="size-3.5" aria-hidden="true" />
              {meta.label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function ResultsSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-5">
      <span className="sr-only">Analysing request…</span>
      <div className="grid grid-cols-3 gap-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[74px] animate-pulse rounded-xl bg-card" />
        ))}
      </div>
      <div className="h-10 animate-pulse rounded-lg bg-card" aria-hidden="true" />
      <div className="grid gap-3 md:grid-cols-2" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col gap-3 rounded-xl border border-border p-4">
            <div className="h-5 w-24 animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-10 animate-pulse rounded-lg bg-muted" />
            <div className="h-3 w-full animate-pulse rounded bg-muted" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  )
}
