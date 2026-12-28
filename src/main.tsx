import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/caveat-brush/latin-400.css'
import '@fontsource/zcool-kuaile/chinese-simplified-400.css'
import { App } from './App'
import { Interactions } from './interactions'
import { planets } from './planets'
import './styles.css'
import './chapters.css'

const root = document.getElementById('root')!
const planet = planets.find((item) => item.id === root.dataset.planet)

createRoot(root).render(
  <StrictMode>
    <App planet={planet} />
    <Interactions />
  </StrictMode>,
)
