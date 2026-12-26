export function TargetOverlapPlate() {
  return (
    <figure className="story-plate target-plate">
      <div className="target-sets" aria-label="Drug A targets A, B, C. Drug B targets B, C, D. B and C are shared.">
        <div><h3>Drug A</h3><p><span>A</span><span className="shared-target">B</span><span className="shared-target">C</span></p></div>
        <div><h3>Drug B</h3><p><span className="shared-target">B</span><span className="shared-target">C</span><span>D</span></p></div>
      </div>
      <p className="story-note target-math">2 shared ÷ 4 distinct = 0.50</p>
      <figcaption>A toy example. The number shows target overlap, not interaction probability.</figcaption>
    </figure>
  )
}

const scenarios = [
  { id: 'S1', title: 'Random pair split', mean: 0.792, sd: 0.011 },
  { id: 'S2', title: 'One unseen drug', mean: 0.693, sd: 0.032 },
  { id: 'S3', title: 'Two unseen drugs', mean: 0.567, sd: 0.103 },
]

const ticks = [0.4, 0.6, 0.8, 1]
const axisMin = ticks[0]
const axisMax = ticks[ticks.length - 1]
const position = (value: number) => (value - axisMin) / (axisMax - axisMin) * 100

export function ResultsChart() {
  return (
    <figure className="notes-results" aria-labelledby="notes-results-title">
      <h3 id="notes-results-title">DCBD2.0 · Test AUROC</h3>
      <ul className="notes-auroc">
        {scenarios.map(({ id, title, mean, sd }) => (
          <li key={id} className="notes-auroc-row">
            <span className="notes-scenario"><strong>{id}</strong> {title}</span>
            <span className="notes-auroc-track" aria-hidden="true">
              <span className="notes-auroc-chance" style={{ left: `${position(0.5)}%` }} />
              <span className="notes-auroc-range" style={{
                left: `${position(mean - sd)}%`,
                width: `${position(mean + sd) - position(mean - sd)}%`,
              }}>
                <span className="notes-auroc-mean" />
              </span>
            </span>
            <strong className="notes-auroc-value">{mean.toFixed(3)} ± {sd.toFixed(3)}</strong>
          </li>
        ))}
      </ul>
      <div className="notes-auroc-row notes-auroc-axis" aria-hidden="true">
        <div className="notes-auroc-track">
          {ticks.map(tick => <span key={tick} style={{ left: `${position(tick)}%` }}>{tick.toFixed(1)}</span>)}
        </div>
      </div>
      <figcaption>
        Mean ±1 standard deviation across five folds. The dashed line marks chance (0.50).
        S1 allows drugs to recur across splits. In S2 and S3, one or two drugs per test pair were absent from training.
        Train/validation/test split was 60/20/20. Manuscript §3.2 and Tables 1–2.
      </figcaption>
    </figure>
  )
}


