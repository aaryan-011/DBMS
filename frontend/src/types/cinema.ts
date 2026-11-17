export interface MovieCast {
  name: string;
  role: string;
  photo?: string;
}

export interface MoviePosterArt {
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  monochromeBg: string;
  iconName: string;
  tagline: string;
}

export interface Movie {
  id: string;
  title: string;
  tagline: string;
  rating: string; // e.g. "PG-13", "R", "U/A 16+"
  runtimeMinutes: number;
  genres: string[];
  languages: string[];
  formats: ('IMAX Laser' | 'Dolby Atmos' | '4DX' | '2D 4K' | 'ScreenX')[];
  releaseDate: string;
  synopsis: string;
  director: string;
  cast: MovieCast[];
  criticsScore: number; // e.g. 96
  audienceScore: number; // e.g. 94
  isUpcoming: boolean;
  trailerYoutubeId?: string;
  posterArt: MoviePosterArt;
  featured?: boolean;
}

export interface Cinema {
  id: string;
  name: string;
  city: string;
  area: string;
  address: string;
  screenTypes: string[];
  distanceKm: number;
}

export interface Showtime {
  id: string;
  movieId: string;
  cinemaId: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "18:45"
  format: 'IMAX Laser' | 'Dolby Atmos' | '4DX' | '2D 4K' | 'ScreenX';
  hall: string; // "Screen 1 - IMAX Audi"
  pricing: {
    vip: number;
    premium: number;
    standard: number;
  };
}

export type SeatTier = 'vip' | 'premium' | 'standard' | 'wheelchair';
export type SeatStatus = 'available' | 'occupied' | 'locked' | 'selected';

export interface Seat {
  id: string; // e.g. "A1", "C12"
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  status: SeatStatus;
}

export interface ConcessionItem {
  id: string;
  name: string;
  category: 'Popcorn' | 'Combos' | 'Gourmet' | 'Beverages';
  description: string;
  price: number;
  calories: string;
  dietary: 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Chef Special';
}

export interface Booking {
  id: string;
  bookingRef: string;
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  seats: Seat[];
  concessions: { item: ConcessionItem; quantity: number }[];
  priceBreakdown: {
    ticketsTotal: number;
    concessionsTotal: number;
    convenienceFee: number;
    taxes: number;
    discount: number;
    grandTotal: number;
  };
  payment: {
    method: 'upi' | 'card' | 'netbanking' | 'applepay';
    transactionId: string;
    paidAt: number;
    status: 'confirmed' | 'cancelled';
  };
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  qrCodeToken: string;
  createdAt: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: number;
  read: boolean;
  category: 'release' | 'booking' | 'perk' | 'reminder';
  movieId?: string;
  movieTitle?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipTier: 'Silver Cineaste' | 'Gold Prestige' | 'Black Label VIP';
  loyaltyPoints: number;
  favoriteCity: string;
  favoriteGenres: string[];
  pushNotificationsAllowed: boolean;
  newReleaseAlerts: boolean;
  exclusiveDiscounts: boolean;
  savedCards: {
    id: string;
    last4: string;
    brand: string;
    expiry: string;
    holderName: string;
  }[];
  savedUpiIds: string[];
  watchlistMovieIds: string[];
}
