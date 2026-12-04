import {
  ClipboardPaste,
  Eye,
  FileCheck2,
  FileText,
  Flag,
  Layers,
  PencilLine,
  Quote,
  ScanSearch,
  SearchCheck,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react'
import type { Metadata } from 'next'
import { PageHeader, SectionHeading } from '@/components/site/page-header'

export const metadata: Metadata = {
  title: 'How it works',
  description: 'The BriefReady workflow, vague-term risk dictionary, and the safeguards that keep AI output honest.',
}

const STEPS: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Paste request', description: 'The original client message goes in as-is.', icon: ClipboardPaste },
  { title: 'AI analysis', description: 'The model reads the request and extracts requirements.', icon: ScanSearch },
  { title: 'Classify requirements', description: 'Each item is marked Confirmed, Unclear, or Missing.', icon: Layers },
  { title: 'Verify quotes', description: 'Code checks every supporting phrase against the request.', icon: SearchCheck },
  { title: 'Generate brief', description: 'A draft brief, questions, and checklist for review.', icon: FileText },
]

const VAGUE_TERMS = [
  { term: 'Modern design', risk: 'No visual direction', clarification: 'Which style or reference site?' },
  { term: 'User-friendly', risk: 'No measurable expectation', clarification: 'Which user actions must be easy?' },
  { term: 'ASAP', risk: 'No definite deadline', clarification: 'What is the required date?' },
  { term: 'All necessary features', risk: 'Scope undefined', clarification: 'Which exact features?' },
]

const SAFEGUARDS: { text: string; icon: LucideIcon }[] = [
  { text: 'The original request stays visible next to every result.', icon: Eye },
  { text: 'Every Confirmed or Unclear item needs a supporting phrase from the request.', icon: Quote },
  { text: 'Code checks that the phrase actually exists in the request.', icon: SearchCheck },
  { text: 'Unmatched items are downgraded and flagged for review.', icon: Flag },
  { text: 'Schema validation rejects malformed AI output.', icon: FileCheck2 },
  { text: 'The user can always edit the results.', icon: PencilLine },
]

export default function HowItWorksPage() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-12 sm:px-6 lg:gap-20 lg:py-16">
      <PageHeader
        eyebrow="How it works"
        title="From vague message to verified brief"
        description="BriefReady combines an AI model with plain code checks. The model proposes, the code verifies, and a person decides."
      />

      <section aria-labelledby="workflow-title" className="flex flex-col gap-8">
        <SectionHeading id="workflow-title" title="Workflow" />
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">
                    <span className="sr-only">Step </span>
                    {index + 1}
                    <span aria-hidden="true"> / {STEPS.length}</span>
                  </span>
                </div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                {index < STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-4 top-10 hidden h-px w-4 bg-primary/50 lg:block"
                  />
                ) : null}
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="dictionary-title" className="flex flex-col gap-8">
        <SectionHeading
          id="dictionary-title"
          title="Vague-term risk dictionary"
          description="Common phrases that sound like requirements but cannot be built or priced without a follow-up question."
        />
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[36rem] text-left">
            <caption className="sr-only">Vague terms, the risk they carry, and the clarification needed</caption>
            <thead className="bg-secondary text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Term</th>
                <th scope="col" className="px-5 py-3 font-medium">Risk</th>
                <th scope="col" className="px-5 py-3 font-medium">Clarification needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {VAGUE_TERMS.map((row) => (
                <tr key={row.term}>
                  <th scope="row" className="px-5 py-4 font-mono font-medium text-warning">
                    {`“${row.term}”`}
                  </th>
                  <td className="px-5 py-4 text-muted-foreground">{row.risk}</td>
                  <td className="px-5 py-4">{row.clarification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="safeguards-title" className="flex flex-col gap-8">
        <SectionHeading id="safeguards-title" title="Six safeguards" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SAFEGUARDS.map((safeguard) => {
            const Icon = safeguard.icon
            return (
              <li key={safeguard.text} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="text-pretty leading-relaxed">{safeguard.text}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <aside
        aria-labelledby="limitation-title"
        className="flex flex-col gap-3 rounded-xl border border-warning/30 bg-warning/10 p-6 sm:flex-row sm:items-start sm:gap-4"
      >
        <TriangleAlert className="size-5 shrink-0 text-warning" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <h2 id="limitation-title" className="font-semibold text-warning">
            Known limitation
          </h2>
          <p className="text-pretty leading-relaxed">
            The quote check proves a phrase exists in the request, not that the classification is correct. A real
            quote can still be placed in the wrong level, which is why every result stays a draft for human review.
          </p>
        </div>
      </aside>
    </main>
  )
}
