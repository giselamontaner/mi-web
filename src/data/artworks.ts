
import chica from '@/assets/artworks/chica.png'
import mama from '@/assets/artworks/mama.jpeg'
import señor from '@/assets/artworks/señor.png'
import teta from '@/assets/artworks/teta.png'
import virgen from '@/assets/artworks/virgen.png'
import yayoi from '@/assets/artworks/yayoi.jpeg'
import laberinto from '@/assets/artworks/laberinto.jpeg'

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
    title: 'chica DESNUDA',
    category: 'Pintura',
    year: 2024,
    image: chica,
  },
  {
    id: 2,
    title: 'laberinto DEL FAUNO',
    category: 'Lapices de colores',
    year: 2022,
    image: laberinto,
  },
  {
    id: 3,
    title: 'mamá',
    category: 'Dibujo',
    year: 2024,
    image: mama,
  },
    {
    id: 4,
    title: 'hombre desnudo',
    category: 'Pintura',
    year: 2024,
    image: señor,
  },
    {
    id: 5,
    title: 'Teta?',
    category: 'Pintura',
    year: 2024,
    image: teta,
  },
    {
    id: 6,
    title: 'virgen con velo',
    category: 'Dibujo',
    year: 2024,
    image: virgen,
  },
    {
    id: 7,
    title: 'Yayoi Kusama',
    category: 'Dibujo',
    year: 2022,
    image: yayoi,
  },
]
