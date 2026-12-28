import { useLayoutEffect, useRef, useState } from 'react'
import type { InstrumentId } from './IdeaWorkshop'
import './idea-architecture.css'

const assets = `${import.meta.env.BASE_URL}assets/cidr-ddi/`
const original = assets + 'model-architecture.jpg'
const preview = assets + 'model-architecture-preview.webp'

const regions = {
  shape: { label: 'System 1', left: 17.94, top: 11.43, width: 22.14, height: 37.16 },
  context: { label: 'System 2', left: 56.46, top: 11.43, width: 22.15, height: 37.16 },
  alignment: { label: 'Hierarchical Cognitive Alignment', left: 40.67, top: 20.45, width: 15.32, height: 18.81 },
  workspace: { label: 'Global Cognitive Workspace', left: 40.55, top: 43.74, width: 15.53, height: 14.60 },
}

function ArchitectureArtwork({ selected, fullSize = false }: { selected: InstrumentId; fullSize?: boolean }) {
  const { left, top, width, height } = regions[selected]
  return (
    <span className="architecture-artwork">
      <img src={fullSize ? original : preview} loading={fullSize ? 'eager' : 'lazy'}
        width={fullSize ? 11929 : 2700} height={fullSize ? 6378 : 1444}
        alt="Original CIDR-DDI architecture diagram. Parallel structural and biological-semantic branches feed alignment and adaptive fusion, followed by drug graph encoding and interaction prediction." />
      <span className="architecture-highlight" aria-hidden="true" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />
    </span>
  )
}

function FlowArrow() {
  return <svg className="idea-flow-arrow" width="30" height="16" viewBox="0 0 30 16" aria-hidden="true"><path d="M2 9 Q13 5 26 8 M20 3 Q25 5 28 8 Q24 10 21 13" /></svg>
}

function IdeaFlow({ selected }: { selected: InstrumentId }) {
  return (
    <ol className="idea-flow" aria-label="CIDR-DDI model flow">
      <li className="idea-flow-inputs" aria-label="Parallel inputs">
        <span aria-current={selected === 'shape' ? 'step' : undefined}>System 1</span>
        <span className="flow-plus" aria-hidden="true">+</span>
        <span aria-current={selected === 'context' ? 'step' : undefined}>System 2</span>
      </li>
      <li><FlowArrow /><span aria-current={selected === 'alignment' ? 'step' : undefined}>Hierarchical Alignment</span></li>
      <li><FlowArrow /><span aria-current={selected === 'workspace' ? 'step' : undefined}>Global Workspace</span></li>
      <li><FlowArrow /><span>Drug-level Graph &amp; GAT</span></li>
      <li><FlowArrow /><span>DDI Prediction</span></li>
    </ol>
  )
}

function WorkspaceFormula() {
  return (
    <div className="idea-formula">
      <p aria-label="x fused equals w S times s emb plus w T times t emb plus w X times x emb">
        x<sub>fused</sub> = w<sub>S</sub>s<sub>emb</sub> + w<sub>T</sub>t<sub>emb</sub> + w<sub>X</sub>x<sub>emb</sub>
      </p>
      <p aria-label="The three weights sum to one">w<sub>S</sub> + w<sub>T</sub> + w<sub>X</sub> = 1</p>
    </div>
  )
}

export function IdeaArchitecture({ selected, initiallyExpanded = false }: { selected: InstrumentId; initiallyExpanded?: boolean }) {
  const [expanded, setExpanded] = useState(initiallyExpanded)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [zoom, setZoom] = useState(1)
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const anchor = useRef<{ x: number; y: number } | null>(null)

  function openViewer() {
    anchor.current = null
    setZoom(1)
    setViewerOpen(true)
    dialog.current?.showModal()
  }

  function changeZoom(next: number) {
    const scroll = viewport.current
    if (scroll && next !== zoom) {
      anchor.current = {
        x: (scroll.scrollLeft + scroll.clientWidth / 2) / scroll.scrollWidth,
        y: (scroll.scrollTop + scroll.clientHeight / 2) / scroll.scrollHeight,
      }
    }
    setZoom(next)
  }

  useLayoutEffect(() => {
    const scroll = viewport.current
    if (scroll && anchor.current) {
      scroll.scrollLeft = anchor.current.x * scroll.scrollWidth - scroll.clientWidth / 2
      scroll.scrollTop = anchor.current.y * scroll.scrollHeight - scroll.clientHeight / 2
      anchor.current = null
    }
  }, [zoom])

  return (
    <section className="idea-architecture" aria-label="Original model architecture">
      <button type="button" className="architecture-toggle" aria-expanded={expanded} aria-controls="model-architecture"
        onClick={() => setExpanded(value => !value)}>
        {expanded ? 'Hide full model architecture' : 'View full model architecture'}
        <span aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>

      <div className="architecture-fold" id="model-architecture" data-expanded={expanded} inert={!expanded}>
        <div className="architecture-fold-contents">
          <figure className="architecture-figure">
            <p className="architecture-selection">Highlighted <strong>{regions[selected].label}</strong></p>
            <button type="button" className="architecture-preview" onClick={openViewer} aria-label="Enlarge original architecture diagram">
              <ArchitectureArtwork selected={selected} />
              <span className="architecture-figure-action" aria-hidden="true">Enlarge original</span>
            </button>
            <figcaption>Figure 1. Overview of the CIDR-DDI architecture.</figcaption>
          </figure>
          <div className="architecture-reading">
            <h2>From drug representations to interaction predictions</h2>
            <p>System 1 learns a molecular graph in which atoms are nodes and bonds are edges. After alignment and adaptive fusion, a different graph is built from training-set interaction edges. Its nodes represent drugs.</p>
            <p>A multi-head graph attention network (GAT) encodes the drug nodes. An MLP then takes the representations of two drugs and predicts their interaction. During training, backpropagation updates the model parameters.</p>
            <details>
              <summary>Model flow and fusion formula</summary>
              <IdeaFlow selected={selected} />
              <WorkspaceFormula />
              <p>The model learns the weights during training.</p>
            </details>
          </div>
        </div>
      </div>

      <dialog className="architecture-dialog" ref={dialog} aria-labelledby="architecture-dialog-title"
        onClose={() => setViewerOpen(false)}>
        <header className="architecture-dialog-header">
          <h4 id="architecture-dialog-title">Original CIDR-DDI architecture</h4>
          <div className="architecture-zoom" role="group" aria-label="Architecture image zoom">
            <button type="button" onClick={() => changeZoom(Math.max(1, zoom - .5))} disabled={zoom === 1}>Zoom out</button>
            <output aria-live="polite">{Math.round(zoom * 100)}%</output>
            <button type="button" onClick={() => changeZoom(Math.min(4, zoom + .5))} disabled={zoom === 4}>Zoom in</button>
            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </header>
        {viewerOpen && (
          <div className="architecture-viewport" ref={viewport} tabIndex={0} aria-label="Scrollable original diagram">
            <button type="button" className="architecture-enlarged" style={{ width: `${zoom * 100}%` }}
              aria-label={zoom === 4 ? 'Reset diagram zoom' : 'Enlarge diagram'}
              onClick={() => changeZoom(zoom === 4 ? 1 : Math.min(4, zoom + .5))}>
              <ArchitectureArtwork selected={selected} fullSize />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
