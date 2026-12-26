import { createRoot } from 'react-dom/client'
import '@fontsource/caveat-brush/latin-400.css'
import '../styles.css'
import './story.css'
import { ResearchStory } from './ResearchStory'

createRoot(document.getElementById('root')!).render(<ResearchStory />)
