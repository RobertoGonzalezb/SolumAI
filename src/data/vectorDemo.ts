// Vectores de juguete (3 dimensiones) para la demo de embeddings. Las frases
// visibles viven en translations.ts → nodes.vectors.phrases, por id.

export type Vec3 = [number, number, number]

export interface VectorPoint {
  id: string
  v: Vec3
}

// Las longitudes varían a propósito: la similitud coseno solo mira la
// dirección, así que puntos de un mismo tema quedan en el mismo "rayo" pero
// separados en pantalla.
export const POINTS: VectorPoint[] = [
  { id: 'drywall', v: [0.86, 0.65, 0.21] },
  { id: 'texture', v: [0.37, 0.27, 0.19] },
  { id: 'timeline', v: [0.53, 0.6, 0.07] },
  { id: 'basement', v: [-0.57, 0.38, 0.5] },
  { id: 'remodel', v: [-0.25, 0.15, 0.34] },
  { id: 'egress', v: [-0.94, 0.29, 0.5] },
  { id: 'warranty', v: [0.15, -0.92, 0.58] },
  { id: 'claims', v: [0.15, -0.37, 0.2] },
  { id: 'roof', v: [-0.07, -0.45, 0.66] },
]

// Un vector por pregunta, en el mismo orden que nodes.rag.questions.
export const QUERIES: Vec3[] = [
  [0.43, 0.48, 0.28],
  [-0.35, 0.45, 0.32],
  [0.23, -0.45, 0.49],
]

export function cosine(a: Vec3, b: Vec3): number {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
  const na = Math.hypot(a[0], a[1], a[2])
  const nb = Math.hypot(b[0], b[1], b[2])
  return dot / (na * nb)
}

export function nearest(q: Vec3, n = 3): { point: VectorPoint; score: number }[] {
  return POINTS.map((point) => ({ point, score: cosine(q, point.v) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
}
