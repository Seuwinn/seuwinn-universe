import { ideaUrl, notesUrl, questionUrl } from './idea-links'
import './trail.css'

const researchUrl = import.meta.env.BASE_URL + 'research/'

const steps = [
  { id: 'overview', label: 'Research', href: researchUrl },
  { id: 'question', label: '1 · The Question', href: questionUrl },
  { id: 'idea', label: '2 · The Idea', href: ideaUrl },
  { id: 'notes', label: '3 · My Notes', href: notesUrl },
] as const

export type TrailStep = typeof steps[number]['id']

/** One consistent route bar across the whole CIDR-DDI story, so visitors always know where they are. */
export function ResearchTrail({ current }: { current: TrailStep }) {
  return (
    <nav className="research-trail" aria-label="CIDR-DDI story route">
      {steps.map((step, index) => (
        <span className="research-trail-item" key={step.id}>
          {index > 0 && <span className="research-trail-arrow" aria-hidden="true">→</span>}
          <a href={step.href} aria-current={step.id === current ? 'page' : undefined}
            className={step.id === current ? 'is-current' : undefined}>
            {step.label}
          </a>
        </span>
      ))}
    </nav>
  )
}
