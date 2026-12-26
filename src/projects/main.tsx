import { createRoot } from 'react-dom/client'
import '@fontsource/caveat-brush/latin-400.css'
import '../styles.css'
import { TaxMate } from './TaxMate'
import './taxmate.css'

createRoot(document.getElementById('root')!).render(<TaxMate />)
