export interface Slide {
  src: string
  alt: string
  caption: string
}

export interface Console {
  name: string
  generation: number
  releaseYear: number
  unitsSoldMillions: number | null
  highlight: string
  image: string
}

const commons = (file: string, width = 800): string =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`

export const homeSlides: Slide[] = [
  {
    src: commons('PSX-Console-wController.jpg'),
    alt: 'Original gray Sony PlayStation with controller',
    caption: 'The original PlayStation (SCPH-1001)',
  },
  {
    src: commons('PlayStation-SCPH-1000-with-Controller.jpg'),
    alt: 'Japanese launch model PlayStation SCPH-1000',
    caption: 'Japanese launch model (SCPH-1000), December 1994',
  },
  {
    src: commons('PSX-Memory-Card.jpg'),
    alt: 'PlayStation memory card',
    caption: 'The PlayStation memory card, used to save game progress',
  },
]

export const inventorSlides: Slide[] = [
  {
    src: '/images/kutaragi.jpg',
    alt: 'Ken Kutaragi holding an award on stage',
    caption: 'Ken Kutaragi, the "Father of the PlayStation"',
  },
  {
    src: commons('Nintendo Playstation Prototype (26398118438).jpg'),
    alt: 'Nintendo PlayStation prototype console',
    caption: 'The Nintendo PlayStation prototype that started it all',
  },
]

export const consoles: Console[] = [
  {
    name: 'PlayStation',
    generation: 5,
    releaseYear: 1994,
    unitsSoldMillions: 102.5,
    highlight: 'Brought CD-based 3D gaming to the mainstream.',
    image: commons('PSX-Console-wController.jpg', 500),
  },
  {
    name: 'PlayStation 2',
    generation: 6,
    releaseYear: 2000,
    unitsSoldMillions: 160,
    highlight: 'Best-selling home console ever, and a DVD player too.',
    image: commons('Sony-PlayStation-2-30001-wController-L.jpg', 500),
  },
  {
    name: 'PlayStation 3',
    generation: 7,
    releaseYear: 2006,
    unitsSoldMillions: 87.4,
    highlight: 'Added Blu-ray, HD graphics and the PlayStation Network.',
    image: commons('Sony-PlayStation-3-CECHA01-wController-L.jpg', 500),
  },
  {
    name: 'PlayStation 4',
    generation: 8,
    releaseYear: 2013,
    unitsSoldMillions: 117,
    highlight: 'Built around sharing, streaming and online play.',
    image: commons('PS4-Console-wDS4.jpg', 500),
  },
  {
    name: 'PlayStation 5',
    generation: 9,
    releaseYear: 2020,
    unitsSoldMillions: null,
    highlight: 'Ultra-fast SSD loading and the DualSense controller.',
    image: commons('Black and white Playstation 5 base edition with controller.png', 500),
  },
]
