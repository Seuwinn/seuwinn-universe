import { useState } from 'react'
import { IdeaSprite } from './IdeaSprite'
import './light-table.css'

export type TrainingScene = 'pretraining' | 'refinement' | 'alignment'

const nodes = [[52,55], [85,29], [120,50], [120,88], [84,108], [49,88], [160,34], [182,78]] as const
const bonds = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[2,6],[6,7]] as const
const operations = {
  mask: { label: 'Mask an atom', detail: 'The atom remains in the graph, but its input features are hidden.' },
  bond: { label: 'Drop a bond', detail: 'One edge is removed from this training view, while its two atoms remain.' },
  subgraph: { label: 'Remove a subgraph', detail: 'A small group of atoms and their attached edges is removed from this view.' },
} as const
type Operation = keyof typeof operations

function SampleGraph({ operation }: { operation?: Operation }) {
  const removed = (node: number) => operation === 'subgraph' && node >= 6
  return (
    <svg className="sample-graph" viewBox="20 10 190 120" role="img"
      aria-label={operation ? operations[operation].detail : 'Unaltered conceptual graph with eight vertices'}>
      {bonds.map(([from, to], index) => {
        const missing = removed(from) || removed(to) || (operation === 'bond' && index === 1)
        return <line key={index} x1={nodes[from][0]} y1={nodes[from][1]} x2={nodes[to][0]} y2={nodes[to][1]}
          className={missing ? 'sample-edge is-removed' : 'sample-edge'} />
      })}
      {nodes.map(([x, y], index) => (
        <g key={index} className={removed(index) ? 'sample-node is-removed' : 'sample-node'}>
          <circle cx={x} cy={y} r={9} className={operation === 'mask' && index === 1 ? 'is-masked' : undefined} />
          {operation === 'mask' && index === 1 && <text x={x} y={y} dy=".35em" textAnchor="middle">?</text>}
        </g>
      ))}
    </svg>
  )
}

function Pretraining() {
  const [operation, setOperation] = useState<Operation>('mask')
  const [evidence, setEvidence] = useState<'structure' | 'context'>('structure')
  return (
    <section className="training-page" aria-labelledby="pretraining-title">
      <header className="training-heading">
        <p className="story-note">Light Table · Pretraining</p>
        <h1 id="pretraining-title">Learn each kind of evidence</h1>
        <p className="training-intro">The two systems run in parallel, with each encoder learning from its own type of input.</p>
      </header>
      <div className="training-choices pretraining-switch" role="group" aria-label="Choose a parallel pretraining system">
        <button type="button" aria-pressed={evidence === 'structure'} aria-controls="pretraining-structure"
          onClick={() => setEvidence('structure')}>System 1 · Structure</button>
        <button type="button" aria-pressed={evidence === 'context'} aria-controls="pretraining-context"
          onClick={() => setEvidence('context')}>System 2 · Context</button>
      </div>
      <div className="pretraining-bench" data-evidence={evidence}>
        <section id="pretraining-structure" className="pretraining-structure" aria-labelledby="structure-practice-title">
          <p className="training-label">System 1 · Molecular structure</p>
          <h2 id="structure-practice-title">Change the view of a molecule</h2>
          <div className="training-graphs">
            <figure><SampleGraph /><figcaption>Original graph</figcaption></figure>
            <span className="training-arrow" aria-hidden="true">⟶</span>
            <figure><SampleGraph operation={operation} /><figcaption>Augmented view</figcaption></figure>
          </div>
          <div className="training-controls">
            <div className="training-choices" role="group" aria-label="Graph augmentation">
              {Object.entries(operations).map(([id, { label }]) => (
                <button key={id} type="button" aria-pressed={id === operation} onClick={() => setOperation(id as Operation)}>{label}</button>
              ))}
            </div>
            <p aria-live="polite">{operations[operation].detail}</p>
            <div className="training-loss">
              <p className="training-formula">ℒ<sub>SMILES</sub> = ℒ<sub>con</sub> + ℒ<sub>recon</sub></p>
              <p>A graph attention network learns features that remain consistent across views and reconstructs the atom features.</p>
            </div>
          </div>
        </section>
        <section id="pretraining-context" className="pretraining-context" aria-labelledby="context-practice-title">
          <p className="training-label">System 2 · Biological context</p>
          <h2 id="context-practice-title">Two sources, two encoders</h2>
          <dl className="training-context-lanes">
            <div>
              <dt>Drug target sets</dt>
              <dd>The target encoder learns drug representations whose cosine similarity reflects the Jaccard similarity between their target sets.</dd>
            </div>
            <div>
              <dt>Drug descriptions</dt>
              <dd>BioBERT encodes the biomedical descriptions after drug and target names have been replaced with placeholders.</dd>
            </div>
          </dl>
          <div className="pretraining-art"><IdeaSprite id="context" /></div>
        </section>
      </div>
      <p className="training-caption pretraining-caption" data-evidence={evidence}>Conceptual illustration. The graph is a teaching example.</p>
    </section>
  )
}

function Pairing({ scene }: { scene: 'refinement' | 'alignment' }) {
  const [matching, setMatching] = useState(true)
  const cross = scene === 'alignment'
  const pairs = cross ? [['Structure', 'Targets'], ['Structure', 'Text']] : [['Targets', 'Text']]
  const title = cross ? 'Align across systems' : 'Refine within each system'
  const feedback = matching
    ? cross ? 'Drug A forms two positive pairs, one for each cross-system comparison.'
      : 'Within System 2, Drug A’s target and text representations form a positive pair.'
    : 'These representations belong to different drugs, so they form non-matching pairs.'

  return (
    <section className="training-page" aria-labelledby={scene + '-title'}>
      <header className="training-heading">
        <p className="story-note">Light Table · {cross ? 'Cross-modal alignment' : 'Intra-system refinement'}</p>
        <h1 id={scene + '-title'}>{title}</h1>
        <p className="training-intro">{cross
          ? 'Contrastive learning pairs a drug’s structural representation separately with its target representation and its text representation.'
          : 'Each system first develops its own representations before the two systems are aligned.'}</p>
      </header>
      <div className="pairing-bench">
        <aside className="pairing-lamp-note">
          {!cross && <div className="refinement-note">
            <p className="training-label">System 1 · Molecular structure</p>
            <h2>Keep refining the graph encoder</h2>
            <p>System 1 continues refining the structural encoder after pretraining.</p>
          </div>}
          <div className="training-lamp"><IdeaSprite id="alignment" active /></div>
        </aside>
        <section className="pairing-tray" aria-labelledby="compare-evidence-title">
          <h2 id="compare-evidence-title">{cross ? 'Compare two kinds of evidence at a time' : 'Match evidence within System 2'}</h2>
          <div className="training-choices" role="group" aria-label="Compare drug identities">
            <button type="button" aria-pressed={matching} onClick={() => setMatching(true)}>Same drug</button>
            <button type="button" aria-pressed={!matching} onClick={() => setMatching(false)}>Different drugs</button>
          </div>
          <ul className="pairing-stage" data-match={matching}>
            {pairs.map(([left, right]) => (
              <li key={right}>
                <div className="pairing-evidence" data-evidence={left}>
                  <small>{cross ? 'System 1' : 'System 2'} · Drug A</small>
                  <strong>{left}</strong>
                </div>
                <span className="pairing-thread" aria-hidden="true">{matching ? '⟷' : '×'}</span>
                <div className="pairing-evidence" data-evidence={right}>
                  <small>System 2 · Drug {matching ? 'A' : 'B'}</small>
                  <strong>{right}</strong>
                </div>
              </li>
            ))}
          </ul>
          <p className="pairing-result" role="status">{feedback}</p>
        </section>
      </div>
      <p className="training-caption">Conceptual illustration of training pairs. The letters represent different example drugs.</p>
    </section>
  )
}

export function LightTable({ scene }: { scene: TrainingScene }) {
  return scene === 'pretraining' ? <Pretraining /> : <Pairing key={scene} scene={scene} />
}
