'use client'

import { MessageSquareQuote, TriangleAlert } from 'lucide-react'
import type { Requirement } from '@/lib/schema'
import { STATUS_META } from '@/lib/status'
import { cn } from '@/lib/utils'

type RequirementCardProps = {
  requirement: Requirement
  quoteVerified: boolean
  onActivate: (quote: string | null) => void
}

export function RequirementCard({ requirement, quoteVerified, onActivate }: RequirementCardProps) {
  const meta = STATUS_META[requirement.status]
  const StatusIcon = meta.icon
  const titleId = `${requirement.id}-title`
  const highlightQuote = quoteVerified ? requirement.quote : null

  return (
    <article
      tabIndex={0}
      aria-labelledby={titleId}
      onMouseEnter={() => onActivate(highlightQuote)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(highlightQuote)}
      onBlur={() => onActivate(null)}
      className={cn(
        'flex flex-col gap-3 rounded-xl border bg-card p-4 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/40',
        meta.border,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium', meta.pill)}>
          <StatusIcon className="size-3.5" aria-hidden="true" />
          {meta.label}
        </span>
        <span className="font-mono text-xs text-muted-foreground">{requirement.category}</span>
        {requirement.flagged && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive ring-1 ring-inset ring-destructive/35">
            <TriangleAlert className="size-3.5" aria-hidden="true" />
            Quote not verified
          </span>
        )}
      </div>

      <h3 id={titleId} className="text-pretty text-base font-medium leading-snug">
        {requirement.text}
      </h3>

      {requirement.quote ? (
        <blockquote
          className={cn(
            'flex gap-2 rounded-lg bg-muted px-3 py-2 font-mono text-[13px] leading-relaxed',
            requirement.flagged ? 'text-muted-foreground line-through decoration-destructive/60' : 'text-foreground',
          )}
        >
          <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span>
            <span className="sr-only">{requirement.flagged ? 'Unverified quote: ' : 'Quote from request: '}</span>
            {`“${requirement.quote}”`}
          </span>
        </blockquote>
      ) : (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-[13px] text-muted-foreground">
          Not mentioned anywhere in the request.
        </p>
      )}

      <p className="text-sm leading-relaxed text-muted-foreground">{requirement.reason}</p>

      {requirement.clarification && (
        <p className="border-t border-border pt-3 text-sm leading-relaxed">
          <span className={cn('font-medium', meta.text)}>Ask: </span>
          {requirement.clarification}
        </p>
      )}
    </article>
  )
}
