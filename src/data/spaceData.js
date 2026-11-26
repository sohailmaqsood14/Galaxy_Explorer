export const PLANETS_DATA = [
  {
    id: 'mercury',
    name: 'Mercury',
    tagline: 'The Swift Scorched World',
    category: 'Terrestrial',
    distanceFromSun: '57.9 Million km',
    orbitalPeriod: '88 Earth days',
    surfaceTemp: '-180°C to 430°C',
    moons: 0,
    gradient: 'from-stone-400 via-zinc-500 to-neutral-700',
    accent: '#a8a29e',
    description: 'The smallest planet in our solar system and nearest to the Sun, Mercury is only slightly larger than Earth’s Moon with a heavily cratered silicate crust.',
    highlights: ['Fastest orbital speed (47 km/s)', 'Caloris Basin impact crater', 'No substantial atmosphere']
  },
  {
    id: 'venus',
    name: 'Venus',
    tagline: 'Earth’s Shrouded Twin',
    category: 'Terrestrial',
    distanceFromSun: '108.2 Million km',
    orbitalPeriod: '225 Earth days',
    surfaceTemp: '465°C',
    moons: 0,
    gradient: 'from-amber-300 via-orange-400 to-yellow-700',
    accent: '#fbbf24',
    description: 'Wrapped in thick toxic clouds of sulfuric acid, Venus experiences a runaway greenhouse effect making it the hottest planet in the solar system.',
    highlights: ['Retrograde rotation (spins backwards)', 'Surface pressure 92x Earth', 'Brightest natural object after Moon']
  },
  {
    id: 'earth',
    name: 'Earth',
    tagline: 'The Pale Blue Oasis',
    category: 'Terrestrial',
    distanceFromSun: '149.6 Million km',
    orbitalPeriod: '365.25 Earth days',
    surfaceTemp: '15°C (avg)',
    moons: 1,
    gradient: 'from-cyan-400 via-blue-500 to-emerald-600',
    accent: '#22d3ee',
    description: 'Our home world and the only astronomical object known to harbor life, with 71% of its surface covered by dynamic liquid water oceans.',
    highlights: ['Protective magnetosphere', 'Active plate tectonics', 'Nitrogen-oxygen atmosphere']
  },
  {
    id: 'mars',
    name: 'Mars',
    tagline: 'The Red Frontier',
    category: 'Terrestrial',
    distanceFromSun: '227.9 Million km',
    orbitalPeriod: '687 Earth days',
    surfaceTemp: '-65°C (avg)',
    moons: 2,
    gradient: 'from-red-500 via-orange-600 to-amber-900',
    accent: '#f87171',
    description: 'A dusty, cold desert world rich in iron oxide, featuring ancient river valleys, polar ice caps, and the tallest volcano in the solar system.',
    highlights: ['Olympus Mons (21.9 km high)', 'Valles Marineris canyon system', 'Two moons: Phobos & Deimos']
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    tagline: 'King of the Gas Giants',
    category: 'Gas Giant',
    distanceFromSun: '778.5 Million km',
    orbitalPeriod: '11.86 Earth years',
    surfaceTemp: '-110°C',
    moons: 95,
    gradient: 'from-amber-200 via-orange-300 to-stone-600',
    accent: '#fb923c',
    description: 'More than twice as massive as all other planets combined, Jupiter is a swirling world of hydrogen and helium bands and centuries-old storms.',
    highlights: ['The Great Red Spot anticyclone', 'Galilean moons (Europa, Ganymede, Io, Callisto)', 'Strongest planetary magnetic field']
  },
  {
    id: 'saturn',
    name: 'Saturn',
    tagline: 'Jewel of the Solar System',
    category: 'Gas Giant',
    distanceFromSun: '1.43 Billion km',
    orbitalPeriod: '29.45 Earth years',
    surfaceTemp: '-140°C',
    moons: 146,
    gradient: 'from-yellow-200 via-amber-300 to-yellow-700',
    accent: '#fde047',
    description: 'Adorned with an iconic, dazzling system of seven main icy rings spanning up to 282,000 kilometers across.',
    highlights: ['7 distinct ice and rock ring bands', 'Lowest density (less than water)', 'Titan moon with liquid methane lakes']
  },
  {
    id: 'uranus',
    name: 'Uranus',
    tagline: 'The Tilted Ice Giant',
    category: 'Ice Giant',
    distanceFromSun: '2.87 Billion km',
    orbitalPeriod: '84 Earth years',
    surfaceTemp: '-195°C',
    moons: 28,
    gradient: 'from-teal-200 via-cyan-300 to-sky-600',
    accent: '#5eead4',
    description: 'Rotating at a dramatic 98-degree axial tilt, Uranus rolls around the Sun on its side with a pale cyan methane-rich upper atmosphere.',
    highlights: ['97.77° extreme axial tilt', '13 faint dark rings', 'Coldest planetary atmosphere (-224°C)']
  },
  {
    id: 'neptune',
    name: 'Neptune',
    tagline: 'The Supersonic Blue World',
    category: 'Ice Giant',
    distanceFromSun: '4.50 Billion km',
    orbitalPeriod: '164.8 Earth years',
    surfaceTemp: '-200°C',
    moons: 16,
    gradient: 'from-blue-400 via-indigo-600 to-blue-950',
    accent: '#60a5fa',
    description: 'Dark, cold, and whipped by supersonic winds exceeding 2,100 km/h, Neptune is the most distant major planet orbiting our Sun.',
    highlights: ['Fastest winds in the Solar System', 'First planet located via math predictions', 'Captured Kuiper Belt moon Triton']
  }
];

export const GALAXIES_DATA = [
  {
    id: 'milky-way',
    name: 'Milky Way Galaxy',
    type: 'Barred Spiral (SBbc)',
    distance: '0 Light Years (Home)',
    stars: '100 – 400 Billion',
    diameter: '105,700 Light Years',
    summary: 'Our home galaxy containing the Solar System, anchored by Sagittarius A*, a supermassive black hole 4 million times the mass of the Sun.',
    color: 'from-cyan-500/20 to-indigo-600/20'
  },
  {
    id: 'andromeda',
    name: 'Andromeda (M31)',
    type: 'Spiral Galaxy (SA(s)b)',
    distance: '2.537 Million Light Years',
    stars: '~1 Trillion',
    diameter: '220,000 Light Years',
    summary: 'The nearest major galaxy to the Milky Way and the largest member of the Local Group, on a 4.5-billion-year collision course with us.',
    color: 'from-purple-500/20 to-pink-600/20'
  },
  {
    id: 'sombrero',
    name: 'Sombrero Galaxy (M104)',
    type: 'Unbarred Spiral / Lenticular',
    distance: '29.35 Million Light Years',
    stars: '~100 Billion',
    diameter: '50,000 Light Years',
    summary: 'Famous for its brilliant white bulbous core encircled by a thick, symmetrical dust lane resembling a wide-brimmed hat.',
    color: 'from-amber-500/20 to-orange-600/20'
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool Galaxy (M51a)',
    type: 'Grand-Design Spiral',
    distance: '31 Million Light Years',
    stars: '~100 Billion',
    diameter: '76,000 Light Years',
    summary: 'An interacting spiral galaxy whose prominent arms are sculpted by gravitational tugs from its smaller companion NGC 5195.',
    color: 'from-blue-500/20 to-teal-500/20'
  }
];

export const MISSIONS_DATA = [
  {
    year: '1969',
    title: 'Apollo 11 Lunar Landing',
    agency: 'NASA',
    status: 'Historic',
    detail: 'First crewed mission to land humans on the Moon at Mare Tranquillitatis.'
  },
  {
    year: '1977',
    title: 'Voyager 1 & 2 Grand Tour',
    agency: 'NASA / JPL',
    status: 'Active Interstellar',
    detail: 'First human-made spacecraft to enter interstellar space beyond the heliosphere.'
  },
  {
    year: '2021',
    title: 'James Webb Space Telescope',
    agency: 'NASA / ESA / CSA',
    status: 'Active L2 Orbit',
    detail: 'Infrared observatory peering back over 13.5 billion years to the earliest galaxies.'
  },
  {
    year: '2026+',
    title: 'Artemis Deep Space Program',
    agency: 'NASA & International Partners',
    status: 'Ongoing',
    detail: 'Establishing sustainable lunar exploration as a stepping stone to Mars.'
  }
];
