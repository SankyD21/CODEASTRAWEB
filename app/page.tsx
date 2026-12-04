import { ArrowRight, CircleDashed, Quote } from 'lucide-react'
import Link from 'next/link'
import { SectionHeading } from '@/components/site/page-header'
import { StatusPill } from '@/components/site/status-pill'
import type { RequirementStatus } from '@/lib/schema'
import { STATUS_META } from '@/lib/status'
import { cn } from '@/lib/utils'

const VAGUE_REQUESTS = [
  'Build a modern website',
  'Make it simple and user-friendly',
  'Complete it ASAP',
  'Include all necessary features',
]

const MISSING_DECISIONS = [
  'Number of pages',
  'Required features',
  'Content responsibilities',
  'Real deadline',
  'Definition of done',
]

const LEVELS: { status: RequirementStatus; meaning: string; example: string; exampleNote: string }[] = [
  {
    status: 'confirmed',
    meaning: 'Explicitly stated in the request, backed by a quoted phrase.',
    example: '“Logo is attached”',
    exampleNote: 'The client supplies their logo.',
  },
  {
    status: 'unclear',
    meaning: 'Mentioned, but too vague to build or price from.',
    example: '“modern website”',
    exampleNote: 'Which style or reference site?',
  },
  {
    status: 'missing',
    meaning: 'An important decision that has not been settled yet.',
    example: 'Not mentioned anywhere',
    exampleNote: 'Do customers need to pay online?',
  },
]

export default function HomePage() {
  return (
    <main id="main" className="flex flex-col">
      <section aria-labelledby="hero-title" className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:py-28">
          <p className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">Clarity Before Development</p>
          <h1 id="hero-title" className="text-5xl font-semibold tracking-tight sm:text-7xl">
            Brief<span className="text-primary">Ready</span>
          </h1>
          <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground sm:text-2xl">
            AI-Powered Project Brief Analysis and Clarification System
          </p>
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Try the analyser
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="problem-title" className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
          <SectionHeading
            id="problem-title"
            title="The problem"
            description="Client requests sound clear but leave every important decision open. Work starts on guesses, and the guesses become disputes."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">What the client says</h3>
              <ul className="flex flex-col gap-3">
                {VAGUE_REQUESTS.map((phrase) => (
                  <li
                    key={phrase}
                    className="flex items-start gap-3 rounded-lg bg-warning/10 px-4 py-3 text-warning ring-1 ring-inset ring-warning/25"
                  >
                    <Quote className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono leading-relaxed">{phrase}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">What is still missing</h3>
              <ul className="flex flex-col gap-3">
                {MISSING_DECISIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-dashed border-info/40 px-4 py-3 text-foreground"
                  >
                    <CircleDashed className="size-4 shrink-0 text-info" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="levels-title" className="border-b border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
          <SectionHeading
            id="levels-title"
            title="Three levels"
            description="Every requirement is sorted into exactly one level, so you can see what is safe to build on and what needs a question first."
          />
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LEVELS.map((level) => (
              <li
                key={level.status}
                className={cn('flex flex-col gap-4 rounded-xl border bg-card p-6', STATUS_META[level.status].border)}
              >
                <StatusPill status={level.status} className="self-start" />
                <p className="text-pretty text-lg font-medium leading-relaxed">{level.meaning}</p>
                <div className="mt-auto flex flex-col gap-1 rounded-lg bg-secondary px-4 py-3">
                  <span className="font-mono text-sm text-foreground">{level.example}</span>
                  <span className="text-sm text-muted-foreground">{level.exampleNote}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principle-title">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-20 sm:px-6 lg:py-28">
          <h2 id="principle-title" className="text-sm font-medium uppercase tracking-wider text-primary">
            Our principle
          </h2>
          <blockquote className="max-w-4xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Never silently turn an assumption into a fact.
          </blockquote>
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 rounded-md font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See how BriefReady enforces it
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
