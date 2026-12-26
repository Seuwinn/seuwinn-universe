import { useState } from 'react'

const universeUrl = import.meta.env.BASE_URL
const assets = universeUrl + 'assets/taxmate/'
const demoUrl = 'https://taxmate-exff.vercel.app/'

const features = [
  {
    id: 'capture',
    label: 'Receipt capture',
    caption: 'Snap a receipt and review its details. The demo shows a preset result.',
    alt: 'TaxMate’s recognition screen with a sample receipt and its extracted fields.',
  },
  {
    id: 'trip',
    label: 'Shared trip organization',
    caption: 'Keep receipts together and see which friend paid for what.',
    alt: 'TaxMate’s trip overview with simulated travelers, a refund summary, and recent receipts.',
  },
  {
    id: 'status',
    label: 'Refund status tracking',
    caption: 'See what’s pending, submitted, or already refunded.',
    alt: 'TaxMate’s receipt list with a refund status filter and status labels for individual purchases.',
  },
  {
    id: 'airport',
    label: 'Airport checklist',
    caption: 'Check off what you need to bring and do before flying home.',
    alt: 'TaxMate’s airport checklist with document reminders and refund items to review.',
  },
] as const

function ProductGallery() {
  const [selected, setSelected] = useState<(typeof features)[number]>(features[0])
  const desktop = assets + selected.id + '-desktop.webp'
  const mobile = assets + selected.id + '-mobile.webp'

  return (
    <section className="taxmate-gallery" id="meet-taxmate" aria-labelledby="taxmate-gallery-title">
      <div className="taxmate-gallery-menu">
        <h2 id="taxmate-gallery-title">Meet TaxMate</h2>
        <fieldset className="taxmate-feature-picker">
          <legend className="taxmate-visually-hidden">Choose a TaxMate feature</legend>
          {features.map(feature => (
            <label key={feature.id}>
              <input type="radio" name="taxmate-feature" value={feature.id} checked={feature.id === selected.id}
                onChange={() => setSelected(feature)} aria-controls="taxmate-feature-shot" />
              <span>{feature.label}</span>
            </label>
          ))}
        </fieldset>
        <p className="taxmate-feature-caption" id="taxmate-feature-caption" aria-live="polite">{selected.caption}</p>
      </div>

      <figure className="taxmate-feature-shot" id="taxmate-feature-shot" aria-describedby="taxmate-feature-caption">
        <picture>
          <source media="(max-width: 47rem)" srcSet={mobile} width="414" height="920" />
          <img src={desktop} alt={selected.alt} width="1120" height="760" loading="lazy" />
        </picture>
      </figure>
    </section>
  )
}

export function TaxMate() {
  return (
    <div className="taxmate-project">
      <header className="taxmate-masthead taxmate-shell">
        <a href={universeUrl}>← Back to the universe</a>
        <span>Projects</span>
      </header>

      <main className="taxmate-shell">
        <section className="taxmate-hero" aria-labelledby="taxmate-title">
          <div className="taxmate-hero-copy">
            <h1 id="taxmate-title">TaxMate</h1>
            <p className="taxmate-tagline">Less paperwork, more wandering.</p>
            <p>A little travel notebook for keeping tax-refund receipts together.</p>
            <a className="taxmate-hero-link" href="#meet-taxmate">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <img className="taxmate-hero-art" src={assets + 'travel-illustration.webp'}
            alt="" width="1448" height="1086" fetchPriority="high" />
        </section>

        <section className="taxmate-origins" aria-labelledby="taxmate-origins-title">
          <h2 id="taxmate-origins-title">Why I built it</h2>
          <p>I was planning a trip to Korea with two friends when I realized how messy keeping track of tax refund receipts could get. So I decided to build something about it.</p>
        </section>

        <ProductGallery />

        <section className="taxmate-demo" aria-labelledby="taxmate-demo-title">
          <div>
            <h2 id="taxmate-demo-title">Explore the live demo</h2>
            <p>Try TaxMate with a pretend trip and sample receipts. No login needed.</p>
          </div>
          <a className="taxmate-demo-link" href={demoUrl}>
            Open the public demo <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="taxmate-build" aria-labelledby="taxmate-build-title">
          <h2 id="taxmate-build-title">Behind the build</h2>
          <div>
            <p>I worked backward from what my friends and I would need at the airport. I used AI to help me sketch, build, test, and deploy the tool.</p>
            <details>
              <summary>Build notes</summary>
              <p>I built TaxMate with React, TypeScript, and Supabase. The Vercel demo is a separate static build with preset recognition and changes stored in your browser.</p>
            </details>
          </div>
        </section>
      </main>
    </div>
  )
}
