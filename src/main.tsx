import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

// Initialize services
import { initEmailJS } from './services/emailService'
import { initGA, trackPerformance } from './utils/analytics'

// Initialize EmailJS
initEmailJS();

// Initialize Google Analytics
initGA();

// Track performance metrics
trackPerformance();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)