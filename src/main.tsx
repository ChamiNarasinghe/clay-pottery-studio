import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/dm-sans'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'

import App from './app/App'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
