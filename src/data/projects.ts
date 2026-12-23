interface Photo {
  src: string
  alt: string
}
export interface Project {
  title: string
  category: string
  year: number
  location: string
  description: string
  photos: readonly Photo[]
  highlights: readonly string[]
  featured?: boolean
}
const painting = {
  src: '/painting.webp',
  alt: 'Living room with a fireplace during painting and after the walls and ceiling were painted.',
}
const refresh = {
  src: '/refresh.webp',
  alt: 'Fireplace and living room before and after a fresh coat of paint.',
}
export const projects: readonly Project[] = [
  {
    title: 'Barrington Kitchen Remodel',
    category: 'Kitchen Remodeling',
    year: 2024,
    location: 'Barrington, IL',
    description:
      'A full kitchen renovation with custom cabinetry, quartz countertops, new flooring and recessed lighting.',
    photos: [
      {
        src: '/barrington-kitchen.png',
        alt: 'Barrington kitchen with navy cabinets, white countertops, patterned tile flooring and wood shelving.',
      },
    ],
    highlights: [
      'Custom cabinetry',
      'Quartz countertops',
      'New flooring',
      'Recessed lighting',
    ],
    featured: true,
  },
  {
    title: 'Interior Painting & Renovation',
    category: 'Interior Renovation',
    year: 2023,
    location: 'Chicagoland, IL',
    description:
      'Freshly painted walls and a contrasting ceiling give this living space a new look.',
    photos: [painting, refresh],
    highlights: [
      'Wall and ceiling painting',
      'Surface preparation',
      'Floor and fireplace protection',
    ],
  },
]
export const comparisons: readonly (Photo & { title: string })[] = [
  { ...painting, title: 'Living room painting' },
  {
    src: '/remodel.webp',
    alt: 'Built-in cabinets before removal and the opened living space during remodeling.',
    title: 'Interior remodeling',
  },
  { ...refresh, title: 'Living room refresh' },
  { ...painting, title: 'Interior painting' },
  {
    src: '/work.webp',
    alt: 'Finished wall on the left and exposed framing on the right.',
    title: 'Interior wall renovation',
  },
]
