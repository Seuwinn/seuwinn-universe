import { useState } from 'react'

const universeUrl = import.meta.env.BASE_URL
const assets = universeUrl + 'assets/taxmate/'
const demoUrl = 'https://taxmate-exff.vercel.app/'

const features = [
  {
    id: 'capture',
    label: 'Receipt capture',
    caption: 'Add a receipt and review the extracted details. The demo uses preset recognition results.',
    alt: 'TaxMate’s recognition screen with a sample receipt and its extracted fields.',
  },
  {
    id: 'trip',
    label: 'Shared trip organization',
    caption: 'Keep everyone’s receipts together and see who paid for each purchase.',
    alt: 'TaxMate’s trip overview with simulated travelers, a refund summary, and recent receipts.',
  },
  {
    id: 'status',
    label: 'Refund tracking',
    caption: 'Check which receipts are pending, submitted, or already refunded.',
    alt: 'TaxMate’s receipt list with a refund status filter and status labels for individual purchases.',
  },
  {
    id: 'airport',
    label: 'Airport checklist',
    caption: 'Keep track of what to bring and what to do before heading home.',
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
            <p className="taxmate-tagline">Less time sorting receipts, more time exploring.</p>
            <p>A simple way to keep all your travel tax-refund receipts in one place.</p>
            <a className="taxmate-hero-link" href="#meet-taxmate">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <img className="taxmate-hero-art" src={assets + 'travel-illustration.webp'}
            alt="" width="1448" height="1086" fetchPriority="high" />
        </section>

        <section className="taxmate-origins" aria-labelledby="taxmate-origins-title">
          <h2 id="taxmate-origins-title">Why I built it</h2>
          <p>While planning a trip to Korea with two friends, I realized how easily tax-refund receipts could get scattered and hard to track. So I built a tool to keep them organized and make each refund easier to follow.</p>
        </section>

        <ProductGallery />

        <section className="taxmate-demo" aria-labelledby="taxmate-demo-title">
          <div>
            <h2 id="taxmate-demo-title">Try the live demo</h2>
            <p>Explore TaxMate with a sample trip and sample receipts. No account needed.</p>
          </div>
          <a className="taxmate-demo-link" href={demoUrl}>
            Open the demo <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="taxmate-build" aria-labelledby="taxmate-build-title">
          <h2 id="taxmate-build-title">Behind the build</h2>
          <div>
            <p>I started by thinking through what my friends and I would need at the airport, then used AI tools to help design, build, test, and deploy the app.</p>
            <details>
              <summary>Technical notes</summary>
              <p>The full version of TaxMate is built with React, TypeScript, and Supabase. The Vercel demo is a separate static version: receipt recognition uses preset results, and changes are stored in your browser.</p>
            </details>
          </div>
        </section>
      </main>
    </div>
  )
}
