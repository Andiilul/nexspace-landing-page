import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppLayout } from '@component/layouts/_AppLayout.tsx'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from '@/theme'
import { BrowserRouter } from 'react-router/internal/react-server-client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>

    <ThemeProvider theme={theme('light')}>
      <CssBaseline />
      <BrowserRouter>
        <AppLayout>
          <App />
        </AppLayout>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
