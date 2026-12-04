'use client'

import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { Button } from '@/components/ui/button'

export function BriefEditor({ initialBrief }: { initialBrief: string }) {
  const [brief, setBrief] = useState(initialBrief)
  const edited = brief !== initialBrief

  return (
    <SectionCard
      id="brief-heading"
      title="Draft brief"
      description={'Confirmed details only. Open fields say "To be confirmed".'}
      action={
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setBrief(initialBrief)}
            disabled={!edited}
            aria-label="Reset brief to the generated draft"
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
          <CopyButton getText={() => brief} label="draft brief" />
        </div>
      }
    >
      <label htmlFor="brief-text" className="sr-only">
        Editable draft brief
      </label>
      <textarea
        id="brief-text"
        value={brief}
        onChange={(e) => setBrief(e.target.value)}
        rows={14}
        className="w-full resize-y rounded-lg border border-input bg-background px-4 py-3 font-mono text-[13px] leading-relaxed text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      />
    </SectionCard>
  )
}
