import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/monaspace-neon/400.css'
import '@fontsource/monaspace-neon/700.css'
import '@fontsource/monaspace-neon/800.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
