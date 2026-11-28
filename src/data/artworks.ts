
export interface Artwork {
  id: number
  title: string
  category: string
  year: number
  image: string
}

export const artworks: Artwork[] = [
  {
    id: 1,
    title: 'Autorretrato',
    category: 'Pintura',
    year: 2026,
    image: '',
  },
  {
    id: 2,
    title: 'Retrato',
    category: 'Retrato',
    year: 2026,
    image: '',
  },
  {
    id: 3,
    title: 'Rarezas',
    category: 'Pintura',
    year: 2026,
    image: '',
  },
]
