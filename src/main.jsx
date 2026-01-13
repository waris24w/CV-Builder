import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CVBuilder from './components/cv.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CVBuilder />
  </StrictMode>,
)
