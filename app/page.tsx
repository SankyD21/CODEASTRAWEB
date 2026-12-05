import {
  ArrowRight,
  CircleCheck,
  CircleDashed,
  CircleHelp,
  ClipboardPaste,
  FileText,
  ListChecks,
  Quote,
  SearchCheck,
  Shapes,
  ShieldCheck,
  Sparkles,
  SquarePen,
} from 'lucide-react'
import Link from 'next/link'
import type { RequirementStatus } from '@/lib/schema'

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
    <main id="main" className="flex flex-col bg-background">
      <section aria-labelledby="hero-title" className="relative overflow-hidden bg-dark-bg">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-glow-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1152px] px-6 py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-dark-outline bg-dark-surface px-4 py-1 text-label-sm text-dark-accent">
                <span className="size-2 rounded-full bg-dark-accent" aria-hidden="true" />
                Clarity Before Development
              </p>
              <div className="flex flex-col gap-4">
                <h1 id="hero-title" className="text-balance font-display text-display-lg-mobile font-bold text-dark-heading lg:text-display-lg lg:leading-[56px]">
                  BriefReady
                </h1>
                <p className="text-balance font-headline text-headline-md font-bold text-dark-accent">
                  Turn vague client messages into verified project briefs.
                </p>
                <p className="max-w-prose text-pretty font-body text-body-lg text-on-dark-bg">
                  AI-Powered Project Brief Analysis and Clarification System
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/analyze"
                  className="cta-glow inline-flex items-center justify-center gap-2 rounded-md bg-dark-accent px-8 py-4 font-label text-label-lg text-on-dark-accent transition-all duration-120 hover:-translate-y-0.5 hover:bg-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                >
                  <Sparkles className="size-5" aria-hidden="true" />
                  Try the analyser
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-dark-outline bg-dark-surface px-6 py-4 font-label text-label-lg text-dark-heading transition-colors duration-120 hover:border-dark-accent hover:text-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                >
                  <Shapes className="size-5" aria-hidden="true" />
                  How it works
                </Link>
              </div>
              <div className="flex w-full flex-wrap items-center gap-6 border-t border-dark-outline pt-4">
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <ShieldCheck className="size-5 text-dark-accent" aria-hidden="true" />
                  Quote-verified
                </span>
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <ListChecks className="size-5 text-dark-accent" aria-hidden="true" />
                  Three clarity levels
                </span>
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-bg">
                  <SquarePen className="size-5 text-dark-accent" aria-hidden="true" />
                  Drafts for human review
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <article className="flex flex-col gap-4 rounded-2xl border border-dark-outline bg-dark-surface p-6 dark-card-shadow transition-transform duration-120 hover:-translate-y-0.5">
                <header className="flex items-center justify-between gap-4 border-b border-dark-outline pb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="size-5 text-dark-accent" aria-hidden="true" />
                    <h2 className="font-title text-title-md font-bold text-dark-heading">Brief preview</h2>
                  </div>
                  <span className="font-body text-label-sm text-dark-accent">Sample classification</span>
                </header>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1 rounded-xl border border-dark-outline bg-dark-bg p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-sm text-on-dark-bg">Incoming client message</span>
                      <span className="text-label-sm text-dark-accent">Click a card below</span>
                    </div>
                    <p className="font-body text-body-sm text-on-dark-bg">
                      “Hi, build a <mark className="rounded bg-dark-status-unclear-surface px-1 font-bold text-dark-status-unclear">modern website</mark> for my bakery. Need it ASAP. <mark className="rounded bg-dark-status-confirmed-surface px-1 font-bold text-dark-status-confirmed">Logo is attached</mark>.”
                    </p>
                  </div>
                  <button type="button" className="flex flex-col gap-1 rounded-xl border border-dark-outline bg-dark-bg p-4 text-left transition-colors duration-120 hover:border-dark-status-confirmed/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-confirmed-surface px-2 py-1 text-label-sm text-dark-status-confirmed">
                        <CircleCheck className="size-4" aria-hidden="true" />
                        Confirmed
                      </span>
                      <span className="font-body text-body-sm text-on-dark-bg">“Logo is attached”</span>
                    </div>
                    <p className="font-body text-body-md text-dark-heading">The client supplies their logo</p>
                  </button>
                  <button type="button" className="flex flex-col gap-1 rounded-xl border border-dark-status-unclear/50 bg-dark-bg p-4 text-left transition-colors duration-120 hover:border-dark-status-unclear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-unclear-surface px-2 py-1 text-label-sm text-dark-status-unclear">
                        <CircleHelp className="size-4" aria-hidden="true" />
                        Unclear
                      </span>
                      <span className="font-body text-body-sm text-on-dark-bg">“modern website”</span>
                    </div>
                    <p className="font-body text-body-md text-dark-heading">Which style or reference site?</p>
                  </button>
                  <button type="button" className="flex flex-col gap-1 rounded-xl border border-dark-outline bg-dark-bg p-4 text-left transition-colors duration-120 hover:border-dark-status-missing/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-dark-status-missing-surface px-2 py-1 text-label-sm text-dark-status-missing">
                        <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                        </svg>
                        Missing
                      </span>
                      <span className="font-body text-body-sm text-on-dark-bg">Not mentioned anywhere</span>
                    </div>
                    <p className="font-body text-body-md text-dark-heading">Do customers need to pay online?</p>
                  </button>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-dark-outline pt-4">
                  <span className="text-label-sm text-on-dark-bg">1 Confirmed · 1 Unclear · 1 Missing</span>
                  <span className="text-label-sm text-dark-accent">Quote verified in source</span>
                </footer>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="h-10 bg-gradient-to-b from-dark-bg to-background" aria-hidden="true" />

      <section aria-labelledby="problem-title" className="bg-background">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="max-w-prose flex flex-col gap-4">
            <h2 id="problem-title" className="text-balance font-headline text-headline-lg-mobile font-bold text-on-surface-strong lg:text-headline-lg">
              The problem
            </h2>
            <p className="text-pretty font-body text-body-lg text-on-surface">
              Client requests sound clear but leave every important decision open. Work starts on guesses, and the guesses become disputes.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-120 hover:-translate-y-0.5">
              <header className="flex items-center gap-2 border-b border-outline pb-4">
                <Quote className="size-5 text-status-unclear" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-on-surface-strong">What the client says</h3>
              </header>
              <ul className="flex flex-col gap-4 font-body text-body-md text-on-surface">
                {VAGUE_REQUESTS.map((phrase) => (
                  <li key={phrase} className="flex items-start gap-2">
                    <CircleHelp className="mt-0.5 size-4 shrink-0 text-status-unclear" aria-hidden="true" />
                    <span>“{phrase}”</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex h-full flex-col gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-120 hover:-translate-y-0.5">
              <header className="flex items-center gap-2 border-b border-outline pb-4">
                <svg className="size-5 shrink-0 text-status-missing" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                </svg>
                <h3 className="font-headline text-title-lg text-on-surface-strong">What is still missing</h3>
              </header>
              <ul className="flex flex-col gap-4 font-body text-body-md text-on-surface">
                {MISSING_DECISIONS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CircleDashed className="mt-0.5 size-4 shrink-0 text-status-missing" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-t border-outline bg-background">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-headline text-headline-lg-mobile font-bold text-on-surface-strong lg:text-headline-lg">How it works</h2>
            <Link href="/how-it-works" className="inline-flex items-center gap-2 font-label text-label-lg text-primary transition-colors duration-120 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              See the full workflow
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              [ClipboardPaste, 'Paste request'],
              [SearchCheck, 'AI analysis'],
              [Shapes, 'Classify requirements'],
              [Quote, 'Verify quotes'],
              [FileText, 'Generate brief'],
            ].map(([Icon, title]) => (
              <li key={title as string} className="flex h-full flex-col items-start gap-2 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-120 hover:-translate-y-0.5">
                {(() => {
                  const WorkflowIcon = Icon as typeof ClipboardPaste
                  return <WorkflowIcon className="size-6 text-primary" aria-hidden="true" />
                })()}
                <span className="font-title text-title-md font-bold text-on-surface-strong">{title as string}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="levels-title" className="border-t border-outline bg-background">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-8 px-6 py-16">
          <div className="max-w-prose flex flex-col gap-4">
            <h2 id="levels-title" className="text-balance font-headline text-headline-lg-mobile font-bold text-on-surface-strong lg:text-headline-lg">
              Three levels
            </h2>
            <p className="text-pretty font-body text-body-lg text-on-surface">
              Every requirement is sorted into exactly one level, so you can see what is safe to build on and what needs a question first.
            </p>
          </div>
          <ul className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {LEVELS.map((level) => (
              <li key={level.status} className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-outline bg-surface p-6 card-shadow transition-transform duration-120 hover:-translate-y-0.5">
                <div className="flex flex-col gap-4">
                  <span
                    className={
                      level.status === 'confirmed'
                        ? 'inline-flex self-start items-center gap-1 rounded-full bg-status-confirmed-surface px-2 py-1 text-label-sm text-status-confirmed'
                        : level.status === 'unclear'
                          ? 'inline-flex self-start items-center gap-1 rounded-full bg-status-unclear-surface px-2 py-1 text-label-sm text-status-unclear'
                          : 'inline-flex self-start items-center gap-1 rounded-full bg-status-missing-surface px-2 py-1 text-label-sm text-status-missing'
                    }
                  >
                    {level.status === 'confirmed' ? (
                      <CircleCheck className="size-4" aria-hidden="true" />
                    ) : level.status === 'unclear' ? (
                      <CircleHelp className="size-4" aria-hidden="true" />
                    ) : (
                      <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2.5" strokeLinecap="round" />
                      </svg>
                    )}
                    {level.status[0].toUpperCase() + level.status.slice(1)}
                  </span>
                  <p className="text-pretty font-body text-body-md text-on-surface">{level.meaning}</p>
                </div>
                <p className="border-t border-outline pt-4 font-body text-body-sm text-on-surface-muted">
                  {level.status === 'missing'
                    ? `Example: ${level.example}`
                    : `Example quote: ${level.example}`}
                  <br />
                  {level.exampleNote}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="h-10 bg-gradient-to-b from-background to-dark-bg" aria-hidden="true" />

      <section aria-labelledby="principle-title" className="border-b border-dark-outline bg-dark-bg">
        <div className="mx-auto flex max-w-[1152px] flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center">
          <h2 id="principle-title" className="text-balance font-headline text-headline-md font-bold text-dark-heading">
            Never silently turn an assumption into a fact.
          </h2>
          <Link
            href="/how-it-works"
            className="inline-flex shrink-0 items-center gap-2 font-label text-label-lg text-dark-accent transition-colors duration-120 hover:text-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent"
          >
            See how BriefReady enforces it
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-dark-bg">
        <div className="mx-auto max-w-[1152px] px-6 py-16">
          <div className="flex flex-col gap-6 rounded-2xl border border-dark-outline bg-dark-surface p-8 dark-card-shadow sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-balance font-headline text-headline-md font-bold text-dark-heading">
              Ready to turn a vague message into a clear brief?
            </h2>
            <Link
              href="/analyze"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-dark-accent px-6 py-2 font-label text-label-lg text-on-dark-accent transition-colors duration-120 hover:bg-dark-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-surface"
            >
              Try the analyser
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
