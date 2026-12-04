'use client'

import { Eraser, FileText, LoaderCircle, ScanSearch } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import { MAX_REQUEST_LENGTH } from '@/lib/analysis'
import { mockRequest } from '@/lib/mock'
import { cn } from '@/lib/utils'

type RequestPanelProps = {
  value: string
  onChange: (value: string) => void
  onAnalyse: () => void
  isLoading: boolean
  activeQuote: string | null
}

const FIELD_TEXT = 'px-4 py-3.5 font-sans text-[15px] leading-relaxed whitespace-pre-wrap break-words'

export function RequestPanel({ value, onChange, onAnalyse, isLoading, activeQuote }: RequestPanelProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLElement>(null)

  const quoteIndex = activeQuote ? value.indexOf(activeQuote) : -1
  const hasHighlight = activeQuote !== null && quoteIndex >= 0
  const nearLimit = value.length > MAX_REQUEST_LENGTH * 0.9
  const canAnalyse = value.trim().length > 0 && !isLoading

  useEffect(() => {
    const textarea = textareaRef.current
    const mark = markRef.current
    if (!textarea || !mark) return
    const markTop = mark.offsetTop
    const visibleTop = textarea.scrollTop
    const visibleBottom = visibleTop + textarea.clientHeight
    if (markTop < visibleTop || markTop + mark.offsetHeight > visibleBottom) {
      textarea.scrollTop = Math.max(0, markTop - textarea.clientHeight / 3)
      syncScroll()
    }
  }, [activeQuote, quoteIndex])

  function syncScroll() {
    if (textareaRef.current && backdropRef.current) {
      backdropRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && canAnalyse) {
      event.preventDefault()
      onAnalyse()
    }
  }

  return (
    <section aria-labelledby="request-heading" className="flex flex-col gap-4 lg:sticky lg:top-6 lg:self-start">
      <div className="flex items-center justify-between gap-3">
        <h2 id="request-heading" className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Client request
        </h2>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange(mockRequest)}
            disabled={isLoading}
            aria-label="Load the sample bakery request"
          >
            <FileText aria-hidden="true" />
            Sample
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onChange('')
              textareaRef.current?.focus()
            }}
            disabled={isLoading || value.length === 0}
            aria-label="Clear the request text"
          >
            <Eraser aria-hidden="true" />
            Clear
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-input bg-card transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
        <div
          ref={backdropRef}
          aria-hidden="true"
          className={cn(
            FIELD_TEXT,
            'pointer-events-none absolute inset-0 overflow-y-auto text-transparent [scrollbar-gutter:stable] [scrollbar-width:none]',
          )}
        >
          {hasHighlight ? (
            <>
              {value.slice(0, quoteIndex)}
              <mark
                ref={markRef}
                className="rounded-sm bg-primary/30 text-transparent shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_30%,transparent)] transition-colors"
              >
                {activeQuote}
              </mark>
              {value.slice(quoteIndex + (activeQuote?.length ?? 0))}
            </>
          ) : (
            value
          )}
          {'\n '}
        </div>
        <label htmlFor="request-text" className="sr-only">
          {"Paste the client's project request"}
        </label>
        <textarea
          id="request-text"
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_REQUEST_LENGTH))}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          maxLength={MAX_REQUEST_LENGTH}
          aria-describedby="request-counter request-hint"
          placeholder="Paste the client's email or message here…"
          spellCheck
          className={cn(
            FIELD_TEXT,
            'relative block h-72 w-full resize-none bg-transparent text-foreground caret-primary outline-none [scrollbar-gutter:stable] placeholder:text-muted-foreground lg:h-[calc(100dvh-20rem)] lg:max-h-[560px] lg:min-h-72',
          )}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p id="request-hint" className="text-xs text-muted-foreground">
          {hasHighlight ? (
            <span className="text-primary">Highlighting the quoted text for the selected card.</span>
          ) : (
            <>
              Hover or focus a result to highlight its quote.{' '}
              <kbd className="rounded border border-border px-1 font-mono text-[11px]">Ctrl</kbd>
              {' + '}
              <kbd className="rounded border border-border px-1 font-mono text-[11px]">Enter</kbd> to analyse.
            </>
          )}
        </p>
        <p
          id="request-counter"
          className={cn('font-mono text-xs tabular-nums', nearLimit ? 'text-warning' : 'text-muted-foreground')}
        >
          {value.length.toLocaleString()} / {MAX_REQUEST_LENGTH.toLocaleString()}
          <span className="sr-only"> characters used</span>
        </p>
      </div>

      <Button size="lg" className="h-11 text-[15px]" onClick={onAnalyse} disabled={!canAnalyse} aria-busy={isLoading}>
        {isLoading ? (
          <>
            <LoaderCircle className="animate-spin" aria-hidden="true" />
            Analysing…
          </>
        ) : (
          <>
            <ScanSearch aria-hidden="true" />
            Analyse
          </>
        )}
      </Button>
    </section>
  )
}
