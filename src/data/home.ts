export const services = [
  {
    id: 'kitchen',
    path: '/services/kitchen-remodeling/',
    title: 'Kitchen Remodeling',
    tab: 'Kitchen',
    features: ['Cabinets', 'Countertops', 'Backsplashes', 'Kitchen Islands'],
  },
  {
    id: 'bathroom',
    path: '/services/bathroom-remodeling/',
    title: 'Bathroom Remodeling',
    tab: 'Bathroom',
    features: [
      'Walk-In Showers',
      'Soaking Tubs',
      'Vanity & Fixture Upgrades',
      'Tile Floors & Walls',
    ],
  },
  {
    id: 'basement',
    path: '/services/basement-finishing/',
    title: 'Basement Finishing',
    tab: 'Basement',
    features: ['Family Rooms', 'Home Offices', 'Storage', 'Flooring'],
  },
  {
    id: 'flooring',
    path: '/services/flooring/',
    title: 'Flooring',
    tab: 'Flooring',
    features: ['Wood', 'Tile', 'Vinyl', 'Trim'],
  },
  {
    id: 'painting',
    path: '/services/painting/',
    title: 'Painting',
    tab: 'Painting',
    features: ['Walls', 'Ceilings', 'Doors', 'Trim'],
  },
  {
    id: 'repairs',
    path: '/services/home-repairs/',
    title: 'Home Repairs',
    tab: 'Home Repairs',
    features: ['Drywall', 'Doors', 'Carpentry', 'Fixtures'],
  },
] as const

export const steps = [
  [
    'On-Site Inspection',
    'We visit your home to see the space, take measurements and discuss your plans.',
  ],
  [
    'Transparent Estimate',
    'Review the work, materials and timing in your free estimate.',
  ],
  [
    'Prep & Surface Protection',
    'We cover nearby floors and furniture before work begins.',
  ],
  [
    'Precision Execution',
    'The team carries out the agreed work, from installation to finishing details.',
  ],
  [
    'Final Walkthrough',
    'Walk through the finished space with us and point out anything that needs attention.',
  ],
] as const

export const socials = {
  Facebook: 'https://www.facebook.com/infiniterenovationsinc',
  Instagram: 'https://www.instagram.com/infiniterenovations',
  LinkedIn:
    'https://www.linkedin.com/in/infinite-renovations-sales-department/',
  YouTube: 'https://www.youtube.com/channel/UC9xG7D42IBlxlIr-cF2w5cg',
  Google:
    'https://www.google.com/maps/search/?api=1&query=Infinite+Renovations+Schaumburg&query_place_id=ChIJNem-zV8ND4gRe1vpOavTGGw',
  Yelp: 'https://www.yelp.com/biz/infinite-renovations-schaumburg-4',
} as const
