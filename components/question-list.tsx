import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { impactScore, rankDecisions } from '@/lib/analysis'
import type { MissingDecision } from '@/lib/schema'
import { cn } from '@/lib/utils'

const MAX_SCORE = 15

export function QuestionList({ decisions }: { decisions: MissingDecision[] }) {
  const ranked = rankDecisions(decisions)
  const copyText = () => ranked.map((d, i) => `${i + 1}. ${d.question}`).join('\n')

  return (
    <SectionCard
      id="questions-heading"
      title="Questions for the client"
      description="Ranked by impact on cost, scope and time."
      action={<CopyButton getText={copyText} label="client questions" />}
    >
      <ol className="flex flex-col divide-y divide-border">
        {ranked.map((decision, index) => {
          const score = impactScore(decision)
          const high = score >= 11
          return (
            <li key={decision.id} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
              <span className="w-5 shrink-0 pt-0.5 font-mono text-sm text-muted-foreground" aria-hidden="true">
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-pretty text-[15px] font-medium leading-snug">{decision.question}</p>
                <p className="truncate text-sm text-muted-foreground" title={decision.reason}>
                  {decision.reason}
                </p>
                                {decision.impact && (
                  <p className="font-mono text-xs text-muted-foreground">
                    <span className="sr-only">Impact breakdown: </span>
                    cost {decision.impact.cost} · scope {decision.impact.scope} · time {decision.impact.time}
                  </p>
                )}
              </div>
              <span
                className={cn(
                  'h-fit shrink-0 rounded-md px-2 py-1 font-mono text-xs font-medium tabular-nums ring-1 ring-inset',
                  high ? 'bg-primary/15 text-primary ring-primary/35' : 'bg-muted text-muted-foreground ring-border',
                )}
                aria-label={`Impact score ${score} out of ${MAX_SCORE}`}
              >
                {score}/{MAX_SCORE}
              </span>
            </li>
          )
        })}
      </ol>
    </SectionCard>
  )
}
