import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, type Lang, type Translation } from './translations'
import { aiPageCopy } from './aiPage'

interface LanguageContextValue {
  lang: Lang
  t: Translation
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'solum-lang'

function initialLang(): Lang {
  // 1) La elección guardada al cambiar de idioma (se mantiene entre páginas).
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // Almacenamiento bloqueado: seguimos con el idioma del navegador.
  }
  // 2) Inglés por defecto (clientes en Utah); español si el navegador lo pide.
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children, page = 'main' }: { children: ReactNode; page?: 'main' | 'ai' }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    const meta = page === 'ai' ? aiPageCopy[lang].meta : translations[lang].meta
    document.documentElement.lang = lang
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [lang, page])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: translations[lang],
      toggleLang: () =>
        setLang((prev) => {
          const next = prev === 'es' ? 'en' : 'es'
          try {
            localStorage.setItem(STORAGE_KEY, next)
          } catch {
            // Sin almacenamiento: el cambio vale solo para esta página.
          }
          return next
        }),
    }),
    [lang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  return ctx
}
