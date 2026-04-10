import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PatientProvider } from './contexts/PatientContext'
import { ReportProvider } from './contexts/ReportContext'
import { VitalsProvider } from './contexts/VitalsContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PatientProvider>
      <ReportProvider>
        <VitalsProvider>
          <App />
        </VitalsProvider>
      </ReportProvider>
    </PatientProvider>
  </StrictMode>,
)
