'use client'

import { Plus, X } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { CopyButton } from '@/components/copy-button'
import { SectionCard } from '@/components/section-card'
import { Button } from '@/components/ui/button'
import type { ChecklistItem } from '@/lib/analysis'
import { cn } from '@/lib/utils'

export function ChecklistEditor({ initialItems }: { initialItems: ChecklistItem[] }) {
  const [items, setItems] = useState(initialItems)
  const [draft, setDraft] = useState('')
  const baseId = useId()
  const doneCount = items.filter((item) => item.done).length

  function toggle(id: string) {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  function remove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const label = draft.trim()
    if (!label) return
    setItems((current) => [...current, { id: `custom-${crypto.randomUUID()}`, label, done: false }])
    setDraft('')
  }

  const copyText = () => items.map((item) => `- [${item.done ? 'x' : ' '}] ${item.label}`).join('\n')

  return (
    <SectionCard
      id="checklist-heading"
      title="Deliverables checklist"
      description={`${doneCount} of ${items.length} done`}
      action={<CopyButton getText={copyText} label="deliverables checklist" />}
    >
      <ul className="flex flex-col gap-1">
        {items.map((item) => {
          const inputId = `${baseId}-${item.id}`
          return (
            <li
              key={item.id}
              className="group flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
            >
              <input
                id={inputId}
                type="checkbox"
                checked={item.done}
                onChange={() => toggle(item.id)}
                className="size-4 shrink-0 cursor-pointer rounded accent-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              <label
                htmlFor={inputId}
                className={cn(
                  'min-w-0 flex-1 cursor-pointer text-sm leading-relaxed',
                  item.done && 'text-muted-foreground line-through',
                )}
              >
                {item.label}
              </label>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => remove(item.id)}
                aria-label={`Remove "${item.label}"`}
                className="opacity-60 group-hover:opacity-100 focus-visible:opacity-100"
              >
                <X aria-hidden="true" />
              </Button>
            </li>
          )
        })}
      </ul>

      <form onSubmit={add} className="flex gap-2">
        <label htmlFor={`${baseId}-new`} className="sr-only">
          New deliverable
        </label>
        <input
          id={`${baseId}-new`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a deliverable…"
          className="h-8 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        />
        <Button type="submit" variant="outline" disabled={!draft.trim()}>
          <Plus aria-hidden="true" />
          Add
        </Button>
      </form>
    </SectionCard>
  )
}
