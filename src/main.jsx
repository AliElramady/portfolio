import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/baloo-bhaijaan-2/600.css'
import '@fontsource/baloo-bhaijaan-2/800.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import './index.css'
import App from './App'

const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App showContact={root.dataset.contact === 'yes'} />
  </StrictMode>,
)
