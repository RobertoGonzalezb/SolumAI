export type NodeKey = 'agents' | 'rag' | 'vectors' | 'privateAi'

/** Orden y lugar de cada nodo sobre el escudo (rombo: arriba, izquierda, derecha, abajo). */
export const NODE_LAYOUT: { key: NodeKey; pos: 'top' | 'left' | 'right' | 'bottom'; tone: 'copper' | 'bone' }[] = [
  { key: 'agents', pos: 'top', tone: 'copper' },
  { key: 'rag', pos: 'left', tone: 'bone' },
  { key: 'vectors', pos: 'right', tone: 'bone' },
  { key: 'privateAi', pos: 'bottom', tone: 'copper' },
]
