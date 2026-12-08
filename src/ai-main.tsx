import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageProvider } from './i18n/LanguageContext'
import { useSmoothScroll } from './lib/useSmoothScroll'
import './index.css'
import AiApp from './ai/AiApp'

function Root() {
  useSmoothScroll()
  return (
    <LanguageProvider page="ai">
      <AiApp />
    </LanguageProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
