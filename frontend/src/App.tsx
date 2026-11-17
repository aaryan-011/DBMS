/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Film, Search, Sparkles, Filter, Bell, MapPin, 
  Calendar, Ticket, Popcorn, ChevronRight, Star, 
  ShieldCheck, Info, CheckCircle2 
} from 'lucide-react';

import { 
  Movie, Cinema, Showtime, Seat, ConcessionItem, 
  Booking, NotificationItem, UserProfile 
} from './types/cinema';

import { 
  MOCK_MOVIES, MOCK_CINEMAS, MOCK_CONCESSIONS, 
  INITIAL_NOTIFICATIONS, INITIAL_USER_PROFILE, 
  generateShowtimesForMovie 
} from './data/mockCinemaData';

import * as api from './services/api';

import { Navbar } from './components/Navbar';
import { CinemaPoster } from './components/CinemaPoster';
import { MovieDetailModal } from './components/MovieDetailModal';
import { SeatSelectionModal } from './components/SeatSelectionModal';
import { ConcessionsDrawer } from './components/ConcessionsDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TicketPassModal } from './components/TicketPassModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { UserProfileDashboard } from './components/UserProfileDashboard';
import { AuthModal } from './components/AuthModal';

export default function App() {
  // Navigation & City
  const [currentCity, setCurrentCity] = useState<string>('Mumbai');
  const [activeNavTab, setActiveNavTab] = useState<'showing' | 'upcoming' | 'theatres' | 'concessions' | 'profile'>('showing');

  // Search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');

  // Core Data & State with LocalStorage Persistence
  const [movies, setMovies] = useState<Movie[]>(MOCK_MOVIES);
  
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('cinevo_user_profile');
      return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
    } catch {
      return INITIAL_USER_PROFILE;
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('cinevo_bookings');
      if (saved) return JSON.parse(saved);
      // Pre-seed an initial active booking for instant dashboard delight
      const initialShowtime = generateShowtimesForMovie('m1', 'c1')[2];
      return [{
        id: 'bk-initial-101',
        bookingRef: 'CNV-7K9M-4X8L',
        movie: MOCK_MOVIES[0],
        cinema: MOCK_CINEMAS[0],
        showtime: initialShowtime,
        seats: [
          { id: 'B6', row: 'B', number: 6, tier: 'vip', price: 32, status: 'selected' },
          { id: 'B7', row: 'B', number: 7, tier: 'vip', price: 32, status: 'selected' }
        ],
        concessions: [
          { item: MOCK_CONCESSIONS[0], quantity: 1 },
          { item: MOCK_CONCESSIONS[4], quantity: 2 }
        ],
        priceBreakdown: {
          ticketsTotal: 64,
          concessionsTotal: 22.5,
          convenienceFee: 5,
          taxes: 0.9,
          discount: 12.8,
          grandTotal: 79.6
        },
        payment: {
          method: 'upi',
          transactionId: 'TXN-902841920',
          paidAt: Date.now() - 3600000 * 4,
          status: 'confirmed'
        },
        customer: {
          name: 'Aniruddha',
          email: 'aniruddha04185@gmail.com',
          phone: '+91 98200 45892'
        },
        qrCodeToken: 'CINEVO-M1-C1-B6B7',
        createdAt: Date.now() - 3600000 * 4
      }];
    } catch {
      return [];
    }
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    try {
      const saved = localStorage.getItem('cinevo_notifications');
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  // Flow Modals State
  const [selectedMovieForModal, setSelectedMovieForModal] = useState<Movie | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
  const [isConcessionsDrawerOpen, setIsConcessionsDrawerOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isTicketPassModalOpen, setIsTicketPassModalOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return Boolean(localStorage.getItem('cinevo_jwt_token'));
  });

  // Active in-progress transaction context
  const [activeMovie, setActiveMovie] = useState<Movie>(MOCK_MOVIES[0]);
  const [activeCinema, setActiveCinema] = useState<Cinema>(MOCK_CINEMAS[0]);
  const [activeShowtime, setActiveShowtime] = useState<Showtime>(generateShowtimesForMovie('m1', 'c1')[0]);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [selectedConcessions, setSelectedConcessions] = useState<{ item: ConcessionItem; quantity: number }[]>([]);
  const [activePassBooking, setActivePassBooking] = useState<Booking | null>(bookings[0] || null);

  // Sync to localStorage
  useEffect(() => {
    // Fetch live movies from Spring Boot Backend
    api.fetchMovies().then(backendMovies => {
      if (backendMovies && backendMovies.length > 0) {
        const mapped: Movie[] = backendMovies.map(bm => {
          const mockMatch = MOCK_MOVIES.find(m => m.title.toLowerCase() === bm.title.toLowerCase());
          return {
            id: String(bm.movieId),
            title: bm.title,
            tagline: mockMatch ? mockMatch.tagline : 'An exclusive cinema presentation',
            rating: bm.certificate || 'PG-13',
            runtimeMinutes: bm.durationMin,
            genres: bm.genres || ['Action'],
            languages: [bm.language || 'English'],
            formats: ['IMAX Laser', 'Dolby Atmos', '2D 4K'],
            releaseDate: bm.releaseDate || '2026-10-18',
            synopsis: bm.description,
            director: mockMatch ? mockMatch.director : 'Director',
            cast: mockMatch ? mockMatch.cast : [{ name: 'Lead Cast', role: 'Protagonist' }],
            criticsScore: mockMatch ? mockMatch.criticsScore : 92,
            audienceScore: mockMatch ? mockMatch.audienceScore : 90,
            isUpcoming: false,
            featured: bm.movieId === 1,
            posterArt: mockMatch ? mockMatch.posterArt : {
              accentColor: '#F59E0B',
              gradientFrom: '#1E1B4B',
              gradientTo: '#451A03',
              monochromeBg: '#090A10',
              iconName: 'Compass',
              tagline: 'PRESENTED IN ULTRA HD'
            }
          };
        });
        setMovies(mapped);
      }
    }).catch(err => {
      console.warn('Backend movies offline, falling back to local data', err);
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cinevo_user_profile', JSON.stringify(userProfile));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [userProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('cinevo_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('cinevo_notifications', JSON.stringify(notifications));
    } catch (e) {
      console.warn('Storage sync error', e);
    }
  }, [notifications]);

  // Request Web Push Notifications
  const handleRequestPushPermission = async () => {
    if ('Notification' in window) {
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setUserProfile(prev => ({ ...prev, pushNotificationsAllowed: true }));
          new Notification('Cinevo Release Alerts Activated', {
            body: 'You are now first in line for 70mm and IMAX ticket booking drops.',
            icon: '/favicon.ico'
          });
        }
      } catch (err) {
        console.warn('Push permission rejected or not supported', err);
      }
    }
  };

  // Test Push Notification Trigger
  const handleSendTestNotification = () => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: '🚨 Pre-Sales Live: Solaris Reborn: Odyssey',
      body: 'Christopher Nolan\'s 70mm IMAX preview screenings are now unlocked at Grand Luxe.',
      timestamp: Date.now(),
      read: false,
      category: 'release',
      movieId: 'm5',
      movieTitle: 'Solaris Reborn: Odyssey'
    };

    setNotifications(prev => [newNotif, ...prev]);

    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(newNotif.title, { body: newNotif.body });
      } catch {
        // Fallback to in-app notification
      }
    }
  };

  // Mark all notifications as read
  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleAuthSuccess = (updatedProfile: UserProfile, token: string) => {
    setUserProfile(updatedProfile);
    setIsLoggedIn(true);
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `Welcome to Cinevo, ${updatedProfile.name}`,
        body: 'Your luxury cinema privileges and booking pass dashboard are now active.',
        timestamp: Date.now(),
        read: false,
        category: 'perk'
      },
      ...prev
    ]);
  };

  const handleLogout = () => {
    localStorage.removeItem('cinevo_jwt_token');
    localStorage.removeItem('cinevo_user_id');
    setIsLoggedIn(false);
  };

  // Start booking flow from movie card or details
  const handleOpenMovieDetails = (movie: Movie) => {
    setSelectedMovieForModal(movie);
    setIsDetailModalOpen(true);
  };

  const handleSelectShowtime = (movie: Movie, cinema: Cinema, showtime: Showtime) => {
    setActiveMovie(movie);
    setActiveCinema(cinema);
    setActiveShowtime(showtime);
    setSelectedSeats([]);
    setSelectedConcessions([]);
    setIsDetailModalOpen(false);
    setIsSeatModalOpen(true);
  };

  // Step transitions
  const handleProceedToConcessions = (seats: Seat[]) => {
    setSelectedSeats(seats);
    setIsSeatModalOpen(false);
    setIsConcessionsDrawerOpen(true);
  };

  const handleConcessionQuantity = (item: ConcessionItem, delta: number) => {
    setSelectedConcessions(prev => {
      const existing = prev.find(entry => entry.item.id === item.id);
      if (!existing && delta > 0) {
        return [...prev, { item, quantity: delta }];
      }
      if (existing) {
        const newQty = existing.quantity + delta;
        if (newQty <= 0) {
          return prev.filter(entry => entry.item.id !== item.id);
        }
        return prev.map(entry => entry.item.id === item.id ? { ...entry, quantity: newQty } : entry);
      }
      return prev;
    });
  };

  const handleProceedToCheckout = () => {
    setIsConcessionsDrawerOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handleBackToSeats = () => {
    setIsCheckoutModalOpen(false);
    setIsSeatModalOpen(true);
  };

  const handlePaymentSuccess = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
    setActivePassBooking(newBooking);
    setIsCheckoutModalOpen(false);
    setIsTicketPassModalOpen(true);

    // Also add to notifications
    const bookingNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Booking Confirmed: ${newBooking.movie.title}`,
      body: `Ref: ${newBooking.bookingRef}. Seats: ${newBooking.seats.map(s => s.id).join(', ')}. Pass generated.`,
      timestamp: Date.now(),
      read: false,
      category: 'booking',
      movieId: newBooking.movie.id,
      movieTitle: newBooking.movie.title
    };
    setNotifications(prev => [bookingNotif, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? {
      ...b,
      payment: { ...b.payment, status: 'cancelled' }
    } : b));
  };

  // Filter movies for current tab
  const filteredMovies = movies.filter(m => {
    // Nav tab filter
    if (activeNavTab === 'showing' && m.isUpcoming) return false;
    if (activeNavTab === 'upcoming' && !m.isUpcoming) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = m.title.toLowerCase().includes(q);
      const matchDirector = m.director.toLowerCase().includes(q);
      const matchGenre = m.genres.some(g => g.toLowerCase().includes(q));
      if (!matchTitle && !matchDirector && !matchGenre) return false;
    }

    // Genre filter
    if (selectedGenre !== 'All' && !m.genres.includes(selectedGenre)) {
      return false;
    }

    // Format filter
    if (selectedFormat !== 'All' && !m.formats.includes(selectedFormat as any)) {
      return false;
    }

    return true;
  });

  const featuredMovie = movies.find(m => m.featured) || movies[0];
  const activeCityCinemas = MOCK_CINEMAS.filter(c => c.city.toLowerCase() === currentCity.toLowerCase());
  const displayCinemas = activeCityCinemas.length > 0 ? activeCityCinemas : MOCK_CINEMAS;

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 flex flex-col font-sans">
      {/* Universal 3-Zone Compliant Navbar */}
      <Navbar
        currentCity={currentCity}
        onSelectCity={setCurrentCity}
        activeNavTab={activeNavTab}
        onSelectNavTab={setActiveNavTab}
        notifications={notifications}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        userProfile={userProfile}
        bookingCount={bookings.filter(b => b.payment.status === 'confirmed').length}
        isLoggedIn={isLoggedIn}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeNavTab === 'profile' ? (
          <UserProfileDashboard
            userProfile={userProfile}
            bookings={bookings}
            movies={movies}
            onUpdateProfile={setUserProfile}
            onCancelBooking={handleCancelBooking}
            onViewBookingTicket={(b) => {
              setActivePassBooking(b);
              setIsTicketPassModalOpen(true);
            }}
            onSendTestNotification={handleSendTestNotification}
            onRequestPushPermission={handleRequestPushPermission}
          />
        ) : activeNavTab === 'theatres' ? (
          /* Theatres View */
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                Auditoriums & Soundstages · {currentCity}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white font-display mt-1">
                Luxury Cinema Venues
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Equipped with Barco 4K Laser Projection, Dolby Atmos 128-channel array, and plush heated recliners.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayCinemas.map(cinema => (
                <div
                  key={cinema.id}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                      <span className="text-amber-400">{cinema.area}</span>
                      <span>{cinema.distanceKm} km from center</span>
                    </div>

                    <h2 className="text-lg font-bold text-white font-display mb-2">
                      {cinema.name}
                    </h2>
                    <p className="text-xs text-slate-400 mb-4">
                      {cinema.address}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-300">
                      {cinema.screenTypes.map(st => (
                        <span key={st} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveMovie(movies[0]);
                      setActiveCinema(cinema);
                      setActiveShowtime(generateShowtimesForMovie(movies[0].id, cinema.id)[0]);
                      setIsSeatModalOpen(true);
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl bg-white/5 hover:bg-amber-400 hover:text-black text-white text-xs font-bold transition-all border border-white/10 flex items-center justify-center gap-2"
                  >
                    <span>View Showtimes & Reserve</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : activeNavTab === 'concessions' ? (
          /* Concessions Lounge View */
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                In-Seat Dining & Concessions
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white font-display mt-1">
                The Culinary Cinema Lounge
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Handcrafted snacks and craft beverages brought directly to your seat before projection begins.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {MOCK_CONCESSIONS.map(item => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                      <span className="text-amber-400 uppercase">{item.category}</span>
                      <span>{item.calories}</span>
                    </div>

                    <h2 className="text-base font-bold text-white mb-2">
                      {item.name}
                    </h2>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-base font-bold text-white font-mono tabular-nums">
                      ${item.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => {
                        handleOpenMovieDetails(movies[0]);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors"
                    >
                      Book with Movie
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Movies Catalog (Now Showing / Upcoming) */
          <div className="space-y-10 pb-16">
            {/* Storefront Hero Section */}
            {activeNavTab === 'showing' && !searchQuery && (
              <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 p-6 sm:p-12 bg-gradient-to-r from-[#111625] via-[#0C101A] to-[#080B11]">
                  <div className="max-w-2xl relative z-10 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                      <span className="font-semibold uppercase tracking-wider">FEATURED PREMIERE</span>
                      <span aria-hidden="true">·</span>
                      <span>IMAX 70MM LASER</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-white bg-white/10 px-2 py-0.5 rounded text-[10px]">
                        {featuredMovie.rating}
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-bold text-white font-display tracking-tight leading-none">
                      {featuredMovie.title}
                    </h1>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                      {featuredMovie.synopsis}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono pt-2">
                      <div className="flex items-center gap-1 text-emerald-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{featuredMovie.criticsScore}% Critics</span>
                      </div>
                      <div className="flex items-center gap-1 text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{featuredMovie.audienceScore}% Audience</span>
                      </div>
                      <span>{featuredMovie.runtimeMinutes} Mins</span>
                      <span>{featuredMovie.director}</span>
                    </div>

                    <div className="flex items-center gap-3 pt-3">
                      <button
                        onClick={() => handleOpenMovieDetails(featuredMovie)}
                        className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-all shadow-lg shadow-amber-400/20 flex items-center gap-2"
                      >
                        <Ticket className="w-4 h-4" />
                        <span>Book Seats Now</span>
                      </button>

                      <button
                        onClick={() => handleOpenMovieDetails(featuredMovie)}
                        className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs border border-white/10 transition-colors"
                      >
                        View Showtimes & Cast
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Catalog Filter & Search Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-white/10">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies, directors, genres..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-slate-400 hover:text-white absolute right-3 top-2.5"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Filter Controls */}
                <div className="flex items-center gap-3 overflow-x-auto">
                  {/* Genre Dropdown */}
                  <div className="relative">
                    <select
                      value={selectedGenre}
                      onChange={(e) => setSelectedGenre(e.target.value)}
                      className="bg-white/5 border border-white/10 text-slate-300 text-xs font-medium px-3 py-2 rounded-xl appearance-none cursor-pointer focus:outline-none focus:border-amber-400 pr-7"
                    >
                      <option value="All" className="bg-slate-900">All Genres</option>
                      <option value="Sci-Fi" className="bg-slate-900">Sci-Fi</option>
                      <option value="Action" className="bg-slate-900">Action</option>
                      <option value="Thriller" className="bg-slate-900">Thriller</option>
                      <option value="Drama" className="bg-slate-900">Drama</option>
                      <option value="Cyberpunk" className="bg-slate-900">Cyberpunk</option>
                      <option value="Historical" className="bg-slate-900">Historical</option>
                    </select>
                  </div>

                  {/* Format Dropdown */}
                  <div className="relative">
                    <select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="bg-white/5 border border-white/10 text-slate-300 text-xs font-medium px-3 py-2 rounded-xl appearance-none cursor-pointer focus:outline-none focus:border-amber-400 pr-7"
                    >
                      <option value="All" className="bg-slate-900">All Formats</option>
                      <option value="IMAX Laser" className="bg-slate-900">IMAX Laser</option>
                      <option value="Dolby Atmos" className="bg-slate-900">Dolby Atmos</option>
                      <option value="4DX" className="bg-slate-900">4DX</option>
                      <option value="2D 4K" className="bg-slate-900">2D 4K</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Movie Grid */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-white font-display">
                      {activeNavTab === 'showing' ? 'In Theatres Now' : 'Upcoming Blockbuster Premieres'}
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {filteredMovies.length} title{filteredMovies.length === 1 ? '' : 's'} available for reservation
                    </p>
                  </div>
                </div>

                {filteredMovies.length === 0 ? (
                  <div className="py-20 text-center rounded-2xl bg-white/[0.02] border border-white/5">
                    <Film className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">No titles match your query</p>
                    <p className="text-xs text-slate-400 mt-1">Try resetting search filters</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedGenre('All');
                        setSelectedFormat('All');
                      }}
                      className="mt-4 px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredMovies.map((movie) => (
                      <div
                        key={movie.id}
                        className="flex flex-col justify-between group cursor-pointer"
                        onClick={() => handleOpenMovieDetails(movie)}
                      >
                        <div>
                          <CinemaPoster movie={movie} />
                        </div>

                        <div className="mt-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenMovieDetails(movie);
                            }}
                            className="w-full py-2 rounded-lg bg-white/5 group-hover:bg-amber-400 group-hover:text-black text-slate-200 text-xs font-semibold transition-all border border-white/10 group-hover:border-amber-400 flex items-center justify-center gap-1.5"
                          >
                            <span>{movie.isUpcoming ? 'View Teaser & Notify' : 'Book Tickets'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#06080E] py-8 px-4 sm:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-white tracking-wider">CINEVO</span>
            <span>·</span>
            <span>Next-Generation Cinema Ticketing</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Instant Refunds</span>
            <span>·</span>
            <span>Zero Booking Queues</span>
            <span>·</span>
            <span>Web Push Alerts Active</span>
          </div>
        </div>
      </footer>

      {/* Modals & Flow Overlays */}
      <MovieDetailModal
        movie={selectedMovieForModal}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        cinemas={displayCinemas}
        onSelectShowtime={handleSelectShowtime}
      />

      <SeatSelectionModal
        isOpen={isSeatModalOpen}
        onClose={() => setIsSeatModalOpen(false)}
        movie={activeMovie}
        cinema={activeCinema}
        showtime={activeShowtime}
        onProceedToConcessions={handleProceedToConcessions}
      />

      <ConcessionsDrawer
        isOpen={isConcessionsDrawerOpen}
        onClose={() => setIsConcessionsDrawerOpen(false)}
        selectedConcessions={selectedConcessions}
        onUpdateQuantity={handleConcessionQuantity}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        onBackToSeats={handleBackToSeats}
        movie={activeMovie}
        cinema={activeCinema}
        showtime={activeShowtime}
        seats={selectedSeats}
        concessions={selectedConcessions}
        userProfile={userProfile}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <TicketPassModal
        booking={activePassBooking}
        isOpen={isTicketPassModalOpen}
        onClose={() => setIsTicketPassModalOpen(false)}
        onGoToProfile={() => setActiveNavTab('profile')}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
        onSelectMovie={(movieId) => {
          const m = movies.find(item => item.id === movieId);
          if (m) handleOpenMovieDetails(m);
        }}
        onSendTestNotification={handleSendTestNotification}
        pushAllowed={userProfile.pushNotificationsAllowed}
        onRequestPushPermission={handleRequestPushPermission}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
