import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppLayout } from '@component/_AppLayout'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from '@/theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <ThemeProvider theme={theme('light')}>
      <CssBaseline />
      <AppLayout>
        <App />
      </AppLayout>
    </ThemeProvider>
  </StrictMode>,
)
