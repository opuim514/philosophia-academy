import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CursorLight from './CursorLight.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <CursorLight />
  </StrictMode>,
)
