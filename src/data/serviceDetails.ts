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

export const projectBenefits = [
  'One point of contact coordinates your renovation.',
  'We discuss your design and material choices before work begins.',
  'An on-site inspection helps identify what needs attention.',
  'We protect nearby floors and furniture during construction.',
  'We discuss the project schedule and keep you informed.',
  'We walk through the finished space with you and answer your questions.',
] as const
