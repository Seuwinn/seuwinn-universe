import { useState } from 'react'
import { ideaUrl } from './idea-links'
import './question.css'

const assets = `${import.meta.env.BASE_URL}assets/cidr-ddi/`
const desk = assets + 'question-desk.webp'
const molecules = [
  { name: 'Frovatriptan', file: 'frovatriptan.svg', cid: 77992 },
  { name: 'Eletriptan', file: 'eletriptan.svg', cid: 77993 },
]

function TargetPair() {
  return <><span>5-HT<sub>1B</sub></span> <span>5-HT<sub>1D</sub></span></>
}

function ConnectionThreads() {
  return (
    <svg className="desk-threads" viewBox="0 0 1672 941" aria-hidden="true">
      <path d="M637 408 C677 407 704 392 751 379 M933 366 C969 359 989 358 1021 370 M829 449 C838 537 939 565 1114 635" />
      <path d="M635 400 L642 408 L635 417 M1027 364 L1021 370 L1025 379 M1108 623 L1114 635 L1100 638" />
    </svg>
  )
}

export function QuestionFiles() {
  const [inspecting, setInspecting] = useState(false)
  const [notebookOpen, setNotebookOpen] = useState(false)
  const connected = inspecting && notebookOpen

  const toggleLens = () => setInspecting(value => !value)
  const toggleNotebook = () => setNotebookOpen(value => !value)

  return (
    <section id="question" className="question-desk" aria-labelledby="question-title">
      <div className="desk-intro">
        <h2 id="question-title">The Question</h2>
        <p>Try the magnifying glass and notebook to see what other clues we can find.</p>
      </div>

      <div className="desk-scene" data-lens={inspecting} data-notebook={notebookOpen}>
        <img className="desk-painting" src={desk} alt="" width="1672" height="941" />
        <img className="desk-prop desk-prop--lens" src={desk} alt="" width="1672" height="941" />
        <img className="desk-prop desk-prop--notebook" src={desk} alt="" width="1672" height="941" />

        {molecules.map(({ name, file, cid }, index) => (
          <figure className={`desk-molecule desk-molecule--${index === 0 ? 'left' : 'right'}`} key={cid}>
            <img src={assets + file} alt={`Two-dimensional chemical structure of ${name}`} width="760" height="420" />
            <figcaption><a href={`https://pubchem.ncbi.nlm.nih.gov/compound/${cid}`}>{name}</a></figcaption>
          </figure>
        ))}

        {connected && <ConnectionThreads />}

        <button className="desk-object desk-lens" type="button" aria-label="Inspect the magnifying glass"
          aria-pressed={inspecting} onClick={toggleLens}>
          <span className="lens-ink" aria-hidden="true">
            {inspecting ? <><strong>0.16</strong><span>Tanimoto</span></> : 'Look closer'}
          </span>
        </button>

        <button className="desk-object desk-notebook" type="button" aria-label="Open the lab notebook"
          aria-pressed={notebookOpen} onClick={toggleNotebook}>
          <span className="notebook-left" aria-hidden="true">{notebookOpen ? 'Shared targets' : 'Open the notebook'}</span>
          {notebookOpen && <span className="notebook-right" aria-hidden="true"><TargetPair /></span>}
        </button>
      </div>

      <div className="desk-notes">
        <div className="desk-text-controls" aria-label="Explore the lab desk with text controls" role="group">
          <button type="button" aria-pressed={inspecting} onClick={toggleLens}>Structure similarity</button>
          <button type="button" aria-pressed={notebookOpen} onClick={toggleNotebook}>Shared biological targets</button>
        </div>
        <div className="desk-discoveries" role="status">
          {inspecting && <p><strong>0.16</strong> Tanimoto similarity</p>}
          {notebookOpen && <p>Shared targets <strong><TargetPair /></strong></p>}
          {connected && <p className="desk-connection-note">Different shapes, shared targets.</p>}
        </div>
        <div className="desk-footer">
          <small>For research illustration only.</small>
          <a href={ideaUrl}>Continue to The Idea <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  )
}
