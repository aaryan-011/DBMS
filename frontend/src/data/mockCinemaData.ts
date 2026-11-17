import { Movie, Cinema, Showtime, ConcessionItem, UserProfile, NotificationItem } from '../types/cinema';

export const CITIES = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'New York',
  'London',
  'Tokyo'
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: 'm1',
    title: 'Aetherium: The Last Frontier',
    tagline: 'Beyond the horizon of memory lies the pulse of eternity.',
    rating: 'PG-13',
    runtimeMinutes: 164,
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    languages: ['English', 'Hindi', 'Japanese'],
    formats: ['IMAX Laser', 'Dolby Atmos', '4DX'],
    releaseDate: '2026-10-18',
    synopsis: 'When a mysterious crystalline anomaly awakens in the asteroid belt of Saturn, astrophysicist Dr. Elena Vance leads an expedition across uncharted spatial currents, testing the boundaries of human perception and sacrifice.',
    director: 'Denis Villeneuve',
    cast: [
      { name: 'Elena Vance', role: 'Chief Astrophysicist' },
      { name: 'Kaelen Thorne', role: 'Vessel Commander' },
      { name: 'Dr. Akira Sato', role: 'Quantum Engineer' },
      { name: 'Lyra Mercer', role: 'Deep-Space Pilot' }
    ],
    criticsScore: 97,
    audienceScore: 95,
    isUpcoming: false,
    featured: true,
    posterArt: {
      accentColor: '#F59E0B',
      gradientFrom: '#1E1B4B',
      gradientTo: '#451A03',
      monochromeBg: '#090A10',
      iconName: 'Compass',
      tagline: 'AN EXCLUSIVE IMAX 70MM PRESENTATION'
    }
  },
  {
    id: 'm2',
    title: 'Neon Mirage: Sector 7',
    tagline: 'In a city where memories are traded, truth is the ultimate contraband.',
    rating: 'R',
    runtimeMinutes: 142,
    genres: ['Cyberpunk', 'Mystery', 'Thriller'],
    languages: ['English', 'Japanese'],
    formats: ['IMAX Laser', 'Dolby Atmos', '2D 4K'],
    releaseDate: '2026-10-22',
    synopsis: 'In rain-drenched Neo-Kyoto 2099, an unlicensed neural archivist uncovers a conspiratorial protocol that erases corporate whistleblowers before they can broadcast their testimonies.',
    director: 'Nicolas Winding Refn',
    cast: [
      { name: 'Ren Tanaka', role: 'Neural Archivist' },
      { name: 'Mira Vance', role: 'Sector Detective' },
      { name: 'Vincent Karr', role: 'Synthetic Broker' }
    ],
    criticsScore: 93,
    audienceScore: 91,
    isUpcoming: false,
    featured: false,
    posterArt: {
      accentColor: '#06B6D4',
      gradientFrom: '#0F172A',
      gradientTo: '#0284C7',
      monochromeBg: '#080E1A',
      iconName: 'Sparkles',
      tagline: 'AUDIO MASTERED IN DOLBY ATMOS'
    }
  },
  {
    id: 'm3',
    title: 'The Clockwork Symphony',
    tagline: 'A mechanical prodigy, a forbidden concerto, and the revolt of the silent.',
    rating: 'PG-13',
    runtimeMinutes: 135,
    genres: ['Historical', 'Drama', 'Music'],
    languages: ['English', 'French', 'Italian'],
    formats: ['Dolby Atmos', '2D 4K'],
    releaseDate: '2026-10-15',
    synopsis: 'Set during the Victorian mechanical enlightenment, an orphaned horologist constructs a grand musical automaton whose complex harmonics begin to alter human emotions in unpredictable ways.',
    director: 'Guillermo del Toro',
    cast: [
      { name: 'Arthur Pendelton', role: 'The Horologist' },
      { name: 'Beatrice Vane', role: 'Prima Ballerina' },
      { name: 'Lord Sterling', role: 'Royal Patron' }
    ],
    criticsScore: 89,
    audienceScore: 92,
    isUpcoming: false,
    featured: false,
    posterArt: {
      accentColor: '#D97706',
      gradientFrom: '#291404',
      gradientTo: '#170E08',
      monochromeBg: '#120D09',
      iconName: 'Clock',
      tagline: 'ORCHESTRATED WITH THE VIENNA PHILHARMONIC'
    }
  },
  {
    id: 'm4',
    title: 'Veloce: Formula Monaco',
    tagline: '300 kilometers per hour through the narrowest streets on earth.',
    rating: 'PG-13',
    runtimeMinutes: 128,
    genres: ['Action', 'Sport', 'Biography'],
    languages: ['English', 'Italian'],
    formats: ['IMAX Laser', '4DX', 'Dolby Atmos'],
    releaseDate: '2026-10-24',
    synopsis: 'The electrifying true rivalry of the 1994 Monaco Grand Prix, chronicling two drivers pushing engineering, downforce, and psychological grit past the physical breaking point.',
    director: 'Joseph Kosinski',
    cast: [
      { name: 'Marco Valenti', role: 'Lead Driver' },
      { name: 'Christian Brandt', role: 'Defending Champion' },
      { name: 'Sofia Conti', role: 'Race Strategist' }
    ],
    criticsScore: 91,
    audienceScore: 96,
    isUpcoming: false,
    featured: false,
    posterArt: {
      accentColor: '#EF4444',
      gradientFrom: '#3B0764',
      gradientTo: '#991B1B',
      monochromeBg: '#170A0A',
      iconName: 'Zap',
      tagline: 'FEATURING REAL ON-BOARD 4K IMAX CAMERAS'
    }
  },
  {
    id: 'm5',
    title: 'Solaris Reborn: Odyssey',
    tagline: 'The planet is remembering us.',
    rating: 'U/A 16+',
    runtimeMinutes: 155,
    genres: ['Sci-Fi', 'Mystery', 'Philosophical'],
    languages: ['English'],
    formats: ['IMAX Laser', 'Dolby Atmos'],
    releaseDate: '2026-11-20',
    synopsis: 'A reimagining of Stanislaw Lem’s timeless meditation on consciousness. A research vessel orbiting an ocean world discovers that the living oceanic surface manifests the physical incarnations of their deepest regrets.',
    director: 'Christopher Nolan',
    cast: [
      { name: 'Dr. Kris Kelvin', role: 'Senior Psychologist' },
      { name: 'Harey', role: 'The Manifestation' },
      { name: 'Dr. Snaut', role: 'Cyberneticist' }
    ],
    criticsScore: 98,
    audienceScore: 97,
    isUpcoming: true,
    featured: false,
    posterArt: {
      accentColor: '#8B5CF6',
      gradientFrom: '#1E1B4B',
      gradientTo: '#4C1D95',
      monochromeBg: '#0C0A1A',
      iconName: 'Moon',
      tagline: 'BOOKINGS OPEN IN 3 DAYS'
    }
  },
  {
    id: 'm6',
    title: 'The Last Ronin 2099',
    tagline: 'Honor survives the iron winter.',
    rating: 'R',
    runtimeMinutes: 138,
    genres: ['Action', 'Anime', 'Adventure'],
    languages: ['Japanese', 'English'],
    formats: ['IMAX Laser', 'Dolby Atmos', 'ScreenX'],
    releaseDate: '2026-11-28',
    synopsis: 'A lone cybernetically modified samurai wanders the desolate frozen wastelands of the northern archipelago, carrying the last ancestral sword forged before the great solar collapse.',
    director: 'Shinichiro Watanabe',
    cast: [
      { name: 'Jinrai', role: 'The Wanderer' },
      { name: 'Aoi', role: 'Rebel Courier' },
      { name: 'Kuroda', role: 'Syndicate Regent' }
    ],
    criticsScore: 94,
    audienceScore: 98,
    isUpcoming: true,
    featured: false,
    posterArt: {
      accentColor: '#F43F5E',
      gradientFrom: '#18181B',
      gradientTo: '#881337',
      monochromeBg: '#130B10',
      iconName: 'Shield',
      tagline: 'EXCLUSIVE JAPANESE PREVIEW ENGAGEMENT'
    }
  }
];

export const MOCK_CINEMAS: Cinema[] = [
  {
    id: 'c1',
    name: 'Cinevo Grand Luxe & IMAX Laser',
    city: 'Mumbai',
    area: 'Bandra Kurla Complex (BKC)',
    address: 'Level 4, The Opus Pavilions, BKC Avenue, Mumbai 400051',
    screenTypes: ['IMAX Laser', 'Dolby Atmos', 'VIP Recliners', 'Gourmet Lounge'],
    distanceKm: 2.4
  },
  {
    id: 'c2',
    name: 'Cinevo Royale Dolby Cinema',
    city: 'Mumbai',
    area: 'Lower Parel',
    address: 'High Street Palladium, Senapati Bapat Marg, Mumbai 400013',
    screenTypes: ['Dolby Atmos', '4DX', 'Luxury Bar'],
    distanceKm: 5.1
  },
  {
    id: 'c3',
    name: 'Cinevo Horizon IMAX 70mm',
    city: 'Bengaluru',
    area: 'Indiranagar',
    address: '100 Feet Road, HAL 2nd Stage, Bengaluru 560038',
    screenTypes: ['IMAX Laser', 'Dolby Atmos', 'Artisan Cafe'],
    distanceKm: 3.8
  },
  {
    id: 'c4',
    name: 'Cinevo Lincoln Centre & 4DX',
    city: 'New York',
    area: 'Upper West Side',
    address: 'Broadway & 67th St, New York, NY 10023',
    screenTypes: ['IMAX Laser', 'Dolby Atmos', '4DX'],
    distanceKm: 1.2
  },
  {
    id: 'c5',
    name: 'Cinevo Leicester Square Premiere',
    city: 'London',
    area: 'West End',
    address: '40 Leicester Square, London WC2H 7LP',
    screenTypes: ['IMAX Laser', 'Dolby Atmos', 'VIP Private Balcony'],
    distanceKm: 0.8
  },
  {
    id: 'c6',
    name: 'Cinevo Roppongi Hills Grand',
    city: 'Tokyo',
    area: 'Minato City',
    address: '6-10-1 Roppongi, Minato City, Tokyo 106-6108',
    screenTypes: ['IMAX Laser', 'ScreenX', 'Dolby Atmos'],
    distanceKm: 1.9
  }
];

export const MOCK_CONCESSIONS: ConcessionItem[] = [
  {
    id: 'snack-1',
    name: 'Artisan White Truffle & Sea Salt Popcorn',
    category: 'Popcorn',
    description: 'Slow-popped heirloom non-GMO kernels infused with genuine Umbrian white truffle butter and flaky fleur de sel.',
    price: 9.50,
    calories: '380 kcal',
    dietary: 'Vegetarian'
  },
  {
    id: 'snack-2',
    name: 'Smoked Caramel & Bourbon Butter Popcorn',
    category: 'Popcorn',
    description: 'Crisp small-batch kettle corn coated with rich French butter, dark muscovado sugar, and a hint of charred vanilla.',
    price: 9.00,
    calories: '420 kcal',
    dietary: 'Vegetarian'
  },
  {
    id: 'snack-3',
    name: 'Blue Corn Nachos with Smoked Queso & Guacamole',
    category: 'Gourmet',
    description: 'Crisp organic stone-ground blue tortilla crisps served with warm aged white cheddar queso and freshly smashed Hass guacamole.',
    price: 12.00,
    calories: '540 kcal',
    dietary: 'Vegetarian'
  },
  {
    id: 'snack-4',
    name: 'Cinevo Signature Duo Combo',
    category: 'Combos',
    description: 'Large Truffle Popcorn tub, two craft fountain beverages or bottled sodas, and imported dark chocolate espresso beans.',
    price: 19.50,
    calories: '720 kcal',
    dietary: 'Chef Special'
  },
  {
    id: 'snack-5',
    name: 'Nitro Cold Brew with Vanilla Silk Foam',
    category: 'Beverages',
    description: 'Single-origin Ethiopian cold brew charged with nitrogen for a velvety stout-like pour, topped with chilled Madagascar vanilla froth.',
    price: 6.50,
    calories: '90 kcal',
    dietary: 'Vegan'
  },
  {
    id: 'snack-6',
    name: 'Sicilian Blood Orange Botanical Soda',
    category: 'Beverages',
    description: 'Sparkling artisanal mineral soda cold-pressed with volcanic blood oranges, rosemary sprigs, and organic agave nectar.',
    price: 5.50,
    calories: '110 kcal',
    dietary: 'Vegan'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Pre-sales Opened: Aetherium IMAX Laser',
    body: 'Prime center-row seats for Denis Villeneuve\'s Aetherium: The Last Frontier are now open at Grand Luxe.',
    timestamp: Date.now() - 1000 * 60 * 35, // 35 mins ago
    read: false,
    category: 'release',
    movieId: 'm1',
    movieTitle: 'Aetherium: The Last Frontier'
  },
  {
    id: 'notif-2',
    title: 'New Teaser Released: Solaris Reborn: Odyssey',
    body: 'The first official 70mm trailer for Christopher Nolan\'s Solaris Reborn has been unlocked in your dashboard.',
    timestamp: Date.now() - 1000 * 60 * 180, // 3 hours ago
    read: false,
    category: 'release',
    movieId: 'm5',
    movieTitle: 'Solaris Reborn: Odyssey'
  },
  {
    id: 'notif-3',
    title: 'Black Label Perk: Complimentary Concession',
    body: 'As a Cinevo Prestige Member, enjoy a complimentary White Truffle Popcorn on your next booking with code POPCORN.',
    timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    read: true,
    category: 'perk'
  }
];

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr-8891',
  name: 'Aniruddha',
  email: 'aniruddha04185@gmail.com',
  phone: '+91 98200 45892',
  membershipTier: 'Black Label VIP',
  loyaltyPoints: 1480,
  favoriteCity: 'Mumbai',
  favoriteGenres: ['Sci-Fi', 'Thriller', 'IMAX Laser'],
  pushNotificationsAllowed: false,
  newReleaseAlerts: true,
  exclusiveDiscounts: true,
  savedCards: [
    {
      id: 'crd-1',
      last4: '4242',
      brand: 'Visa Signature',
      expiry: '08/28',
      holderName: 'ANIRUDDHA'
    },
    {
      id: 'crd-2',
      last4: '8819',
      brand: 'Mastercard World Elite',
      expiry: '11/29',
      holderName: 'ANIRUDDHA'
    }
  ],
  savedUpiIds: ['aniruddha@okhdfcbank', 'cinevo@upi'],
  watchlistMovieIds: ['m5', 'm6']
};

export function generateShowtimesForMovie(movieId: string, cinemaId: string): Showtime[] {
  const dates = [
    new Date().toISOString().split('T')[0],
    new Date(Date.now() + 86400000).toISOString().split('T')[0],
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
  ];

  const slots = [
    { time: '11:30 AM', format: 'IMAX Laser' as const, hall: 'Audi 1 - Grand IMAX', vip: 28, premium: 22, standard: 17 },
    { time: '02:45 PM', format: 'Dolby Atmos' as const, hall: 'Audi 2 - SoundStage', vip: 26, premium: 20, standard: 15 },
    { time: '06:15 PM', format: 'IMAX Laser' as const, hall: 'Audi 1 - Grand IMAX', vip: 32, premium: 25, standard: 19 },
    { time: '09:40 PM', format: '4DX' as const, hall: 'Audi 4 - Sensory 4DX', vip: 30, premium: 24, standard: 18 },
  ];

  const results: Showtime[] = [];
  dates.forEach((date, dateIdx) => {
    slots.forEach((slot, slotIdx) => {
      results.push({
        id: `st-${movieId}-${cinemaId}-${dateIdx}-${slotIdx}`,
        movieId,
        cinemaId,
        date,
        time: slot.time,
        format: slot.format,
        hall: slot.hall,
        pricing: {
          vip: slot.vip,
          premium: slot.premium,
          standard: slot.standard,
        }
      });
    });
  });

  return results;
}

export function generateHallSeats(showtime: Showtime): Seat[] {
  // Rows: A, B (VIP Recliner)
  // Rows: C, D, E, F (Premium Club)
  // Rows: G, H, J (Standard Executive)
  // 12 columns per row with center aisle after seat 6
  const rows = [
    { row: 'A', tier: 'vip' as const, price: showtime.pricing.vip },
    { row: 'B', tier: 'vip' as const, price: showtime.pricing.vip },
    { row: 'C', tier: 'premium' as const, price: showtime.pricing.premium },
    { row: 'D', tier: 'premium' as const, price: showtime.pricing.premium },
    { row: 'E', tier: 'premium' as const, price: showtime.pricing.premium },
    { row: 'F', tier: 'premium' as const, price: showtime.pricing.premium },
    { row: 'G', tier: 'standard' as const, price: showtime.pricing.standard },
    { row: 'H', tier: 'standard' as const, price: showtime.pricing.standard },
    { row: 'J', tier: 'standard' as const, price: showtime.pricing.standard },
  ];

  // Deterministic seed occupied seats based on showtime id characters
  const seedString = showtime.id;
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = Math.imul(hash, 31) + seedString.charCodeAt(i);
  }

  const seats: Seat[] = [];
  rows.forEach((r, rowIdx) => {
    for (let num = 1; num <= 12; num++) {
      const seed = Math.abs(hash + rowIdx * 19 + num * 37);
      // Approximately 20% occupied, leaving the vast majority available
      const isOccupied = (seed % 5) === 0;
      const isWheelchair = (r.row === 'J' && (num === 1 || num === 12));
      const seatPrice = isWheelchair ? Math.round(r.price * 0.8) : r.price;
      
      seats.push({
        id: `${r.row}${num}`,
        row: r.row,
        number: num,
        tier: isWheelchair ? 'wheelchair' : r.tier,
        price: seatPrice,
        status: isOccupied ? 'occupied' : 'available',
      });
    }
  });

  return seats;
}
