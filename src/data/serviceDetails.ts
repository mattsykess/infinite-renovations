import type { services } from './home'

export const serviceDetails = {
  basement:
    'Complete basement finishing — framing, electrical, plumbing and drywall',
  kitchen: 'Kitchen remodeling — cabinetry, countertops and appliances',
  bathroom: 'Bathroom remodeling — tile, fixtures, vanities and more',
  flooring: 'Hardwood, luxury vinyl plank, tile and carpet installation',
  painting: 'Interior painting — ceilings, walls, trim and doors',
  repairs: 'General home repairs and handyman services',
} satisfies Record<(typeof services)[number]['id'], string>

export const servicePages = {
  kitchen: {
    alt: 'White cabinets and warm lighting around a kitchen window',
    intro: 'Where do you set down groceries, prep meals and gather with family? We plan your kitchen around those routines, from the distance between the sink and stove to the storage within reach of each work area.',
    items: [
      'Cabinet layout and installation',
      'Island seating and prep space',
      'Countertop replacement',
      'Tile backsplashes',
      'Sink, lighting and appliance placement',
    ],
  },
  bathroom: {
    alt: 'Glass walk-in shower beside a freestanding tub and wood vanity',
    intro: 'A crowded vanity or a tub you rarely use can take up valuable space. We measure the room and review your plumbing layout to see where a larger shower, extra storage or a second sink could fit.',
    items: [
      'Walk-in showers and glass enclosures',
      'Soaking tubs and tub replacements',
      'Vanities, mirrors and storage',
      'Shower waterproofing and wall tile',
      'Floor tile, faucets and lighting',
    ],
  },
  basement: {
    alt: 'Finished basement with a sectional sofa, built-in shelving and a desk',
    intro: 'A basement can give you a quiet place to work and a separate space for movie nights. We plan around ceiling height, windows and ductwork, keeping storage and mechanical equipment easy to reach.',
    items: [
      'Family room and home office layouts',
      'Framing, insulation and drywall',
      'Lighting and outlet placement',
      'Flooring and baseboards',
      'Storage closets and utility access',
    ],
  },
  flooring: {
    alt: 'Light wood flooring extending through a sunlit living room',
    intro: 'The right floor depends on what happens in each room. We help you compare finishes for busy hallways, wet entryways and quiet bedrooms, then check the subfloor and the transitions between rooms.',
    items: [
      'Old flooring removal and subfloor preparation',
      'Hardwood and luxury vinyl plank installation',
      'Tile layouts and grout selection',
      'Carpet installation',
      'Thresholds, baseboards and trim',
    ],
  },
  painting: {
    alt: 'Fresh green walls with white trim and drop cloths covering the floor',
    intro: 'Light can change how a color looks from one wall to the next. We review colors and finishes with you, protect nearby furniture and prepare the surfaces so old patches and rough edges stay out of sight.',
    items: [
      'Floor and furniture protection',
      'Small hole repairs, sanding and priming',
      'Wall and ceiling painting',
      'Doors, baseboards and window trim',
      'Touch-ups and final cleanup',
    ],
  },
  repairs: {
    alt: 'Contractor adjusting an interior door beside patched drywall',
    intro: 'Have a door that sticks, a dent in the drywall or trim that has come loose? Bring your list to the walkthrough. We inspect each item and explain what can be adjusted, patched or replaced.',
    items: [
      'Drywall patches and paint touch-ups',
      'Door alignment and hardware replacement',
      'Baseboard and casing repairs',
      'Cabinet hinges and drawer adjustments',
      'Minor carpentry and fixture replacement',
    ],
  },
} as const

export const projectBenefits = [
  'One point of contact coordinates your renovation.',
  'We discuss your design and material choices before work begins.',
  'An on-site inspection helps identify what needs attention.',
  'We protect nearby floors and furniture during construction.',
  'We discuss the project schedule and keep you informed.',
  'We walk through the finished space with you and answer your questions.',
] as const
