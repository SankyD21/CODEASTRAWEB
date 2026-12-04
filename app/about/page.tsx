import { Check } from 'lucide-react'
import type { Metadata } from 'next'
import { PageHeader, SectionHeading } from '@/components/site/page-header'

export const metadata: Metadata = {
  title: 'About',
  description: 'The team behind BriefReady, our privacy principles, and how AI was used to build this prototype.',
}

const TEAM = [
  { name: 'Atharva Deshpande', role: 'AI/LLM developer' },
  { name: 'Ahmad Sarve', role: 'Backend, verification and testing' },
  { name: 'Sanskar Dhobe', role: 'Frontend and UI/UX' },
]

const PRIVACY = [
  'Only the text needed for analysis is processed.',
  'No permanent storage of client messages in the MVP.',
  'API keys stay server-side.',
  'AI results are drafts for human review.',
  'The system never contacts clients or approves requirements.',
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export default function AboutPage() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-12 sm:px-6 lg:gap-20 lg:py-16">
      <PageHeader
        eyebrow="About"
        title="Built by a team of three"
        description="BriefReady is a student prototype exploring how AI can help freelancers and agencies ask the right questions before they quote."
      />

      <section aria-labelledby="team-title" className="flex flex-col gap-8">
        <SectionHeading id="team-title" title="Team" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TEAM.map((member) => (
            <li key={member.name} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <span
                aria-hidden="true"
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent font-mono font-medium text-primary"
              >
                {initials(member.name)}
              </span>
              <div className="flex flex-col">
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <section aria-labelledby="privacy-title" className="flex flex-col gap-6">
          <SectionHeading id="privacy-title" title="Privacy and responsible AI" />
          <ul className="flex flex-col gap-3">
            {PRIVACY.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed">
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="disclosure-title" className="flex flex-col gap-6">
          <SectionHeading id="disclosure-title" title="AI disclosure" />
          <p className="rounded-xl border border-border bg-card p-6 text-pretty leading-relaxed">
            AI tools were used to help build this prototype. The team reviewed and edited the content and takes
            responsibility for it.
          </p>
        </section>
      </div>
    </main>
  )
}
