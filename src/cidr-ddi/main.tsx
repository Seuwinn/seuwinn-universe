import { createRoot } from 'react-dom/client'
import '@fontsource/caveat-brush/latin-400.css'
import '@fontsource/zcool-kuaile/chinese-simplified-400.css'
import '../styles.css'
import '../interactions.css'
import { LanguageToggle } from '../i18n'
import './story.css'
import { ResearchStory } from './ResearchStory'

createRoot(document.getElementById('root')!).render(
  <>
    <ResearchStory />
    <LanguageToggle />
  </>,
)
