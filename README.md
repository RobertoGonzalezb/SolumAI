# Solum AI — sitio web

Sitio de Solum AI: automatización con IA, agentes y webs que captan clientes.
React + TypeScript + Vite, con la historia 3D del escudo en React Three Fiber.
Se publica en Vercel desde la rama `main`.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # compila a dist/
npm run lint     # oxlint
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Todo el texto (español e inglés) | `src/i18n/translations.ts` |
| Email, link de Cal.com y caso de estudio con/sin nombre | `src/config.ts` |
| Colores y tipografías | `src/styles/tokens.css` |
| Botones | `src/styles/ui.css` |
| Estilos de secciones | `src/App.css` |
| Historia 3D (actos, escudo) | `src/components/scroll3d/` (spec en `docs/03-prompt-scroll-3d.md`) |
| Imagen al compartir el link | `public/og-image.png` (1200×630) |
| Nodos tocables del escudo (agentes, RAG, vectores, IA privada) | `src/components/nodes/` · textos en `translations.ts → nodes` |
| Vectores de la demo XYZ | `src/data/vectorDemo.ts` |
| Precios de la calculadora | `src/config.ts` (`LEAD_SYSTEM_SETUP`, `LEAD_SYSTEM_MONTHLY`) — deben coincidir con la oferta |
| Sección "IA de obra" (4 sistemas para contratistas) | `src/components/sections/FieldAiSection.tsx` · textos en `translations.ts → fieldAi` |
| Página "Sistemas de IA" (`/ai/`) | `ai/index.html`, `src/ai/AiApp.tsx`, `src/ai/ai.css` · textos en `src/i18n/aiPage.ts` |

## Estructura de la página

1. Hero + historia 3D en cinco actos (`#inicio`); en el acto 03 los cuatro nodos del escudo abren paneles
2. Por qué la rapidez gana obras, con fuentes (`#numeros`)
3. Qué incluye, con precios (`#oferta`) — `SHOW_PRICES` en `config.ts`
4. Calculadora "¿Se paga solo?" (`#calculadora`)
5. IA de obra para contratistas (`#field-ai`): confirmación de oficios, inspecciones y proveedores, notas de obra, IA privada (solo esta muestra precio)
6. Caso de estudio (`#caso-de-estudio`) — anónimo mientras `SHOW_CASE_STUDY_CLIENT = false`
7. Cómo trabajamos (`#metodo`)
8. Quién está detrás (`#nosotros`)
9. Preguntas de constructores (`#preguntas`)
10. Contacto con agenda de Cal.com (`#contacto`)

## Página "Sistemas de IA" (`/ai/`)

Segunda página para cualquier tipo de negocio. Vite la compila como página
aparte (`build.rolldownOptions.input` en `vite.config.ts`).

1. Hero con el escudo y sus cuatro nodos tocables
2. Qué construimos (`#sistemas`): agentes, registros de reuniones, respuestas desde documentos, LLM privado
3. LLM privado (`#llm-privado`): desde $100,000, el único con precio
4. Cómo funciona un proyecto (`#proceso`), principios (`#principios`), dónde empezamos (`#industrias`)
5. Contacto (`#contacto`)

Los links entre páginas salen de `AI_PAGE_HREF` y `HOME_HREF` en `src/config.ts`
(en producción `/ai/` y `/`).

## Accesibilidad y rendimiento

- Con `prefers-reduced-motion` o sin WebGL, la historia 3D se reemplaza por una
  versión estática con el mismo texto, y el scroll suave se desactiva.
- El bundle de three.js se carga aparte (lazy) y la escena solo renderiza
  cuando cambia el scroll.
