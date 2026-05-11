export const categoryMeta = {
  portraits: {
    title: 'Portraits',
    eyebrow: 'Portraits Gallery',
    intro: 'Portrait studies, commissions, and traditional figurative works in oil, charcoal and pastel.',
    backgroundImage: '/images/artwork/portraits/nicole.webp',
    backgroundPosition: 'center 35%',
    filters: ['All', 'Oil', 'Charcoal', 'Pastel']
  },
  'still-life': {
    title: 'Still Life',
    eyebrow: 'Still Life Gallery',
    intro: 'Measured studies of fruit, vessels, flowers and reflective surfaces, painted with quiet precision.',
    backgroundImage: '/images/artwork/still-lifes/bowl-of-braeburns.webp',
    backgroundPosition: 'center 35%',
    filters: ['All', 'Oil', 'Graphite']
  },
  miniatures: {
    title: 'Miniatures',
    eyebrow: 'Miniatures Gallery',
    intro: 'Fine-scale miniature portraits and framed studies informed by traditional technique.',
    backgroundImage: '/images/artwork/miniatures/woolfe.webp',
    backgroundPosition: 'center 35%',
    filters: ['All', 'Portrait', 'Oil']
  }
} as const;
