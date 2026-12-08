// Datos de contacto y switches de contenido en un solo lugar.

export const CONTACT_EMAIL = 'robertogonzalezb4@gmail.com'
export const CAL_LINK = 'robertito-g-az0gey'
export const CAL_URL = `https://cal.com/${CAL_LINK}`

// El caso de estudio se muestra anónimo hasta tener permiso escrito de la
// clienta. Cambiar a true muestra el nombre y el link a su sitio
// (copy en translations.ts → caseStudyNamed).
export const SHOW_CASE_STUDY_CLIENT = false
export const CASE_STUDY_URL = 'https://www.vidasaludisapre.cl/'

// Precios visibles en la sección "Qué incluye". false = solo el qué, sin precios
// (por ejemplo, si prefieres darlos en la llamada).
export const SHOW_PRICES = true

// Precios del Sistema de respuesta, usados por la calculadora. Deben coincidir
// con los textos de la oferta en translations.ts.
export const LEAD_SYSTEM_SETUP = 750
export const LEAD_SYSTEM_MONTHLY = 297

// Links entre páginas. En Vercel: '/ai/' y '/'. La vista previa (artifact)
// necesita rutas a archivos: se pasan al compilar con VITE_AI_HREF y
// VITE_HOME_HREF.
export const AI_PAGE_HREF: string = import.meta.env.VITE_AI_HREF ?? '/ai/'
export const HOME_HREF: string = import.meta.env.VITE_HOME_HREF ?? '/'
