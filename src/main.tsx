import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppLayout } from '@component/layouts/_AppLayout.tsx'
import { theme } from '@/theme'
import { BrowserRouter } from 'react-router/internal/react-server-client'

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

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
