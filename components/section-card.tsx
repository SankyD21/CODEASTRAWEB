import type { ReactNode } from 'react'

type SectionCardProps = {
  id: string
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
}

export function SectionCard({ id, title, description, action, children }: SectionCardProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 id={id} className="text-base font-semibold">
            {title}
          </h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}
