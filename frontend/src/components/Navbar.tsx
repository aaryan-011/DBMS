import React from 'react';
import { Bell, MapPin, User, Ticket, Film, LogIn, LogOut } from 'lucide-react';
import { CITIES } from '../data/mockCinemaData';
import { UserProfile, NotificationItem } from '../types/cinema';

interface NavbarProps {
  currentCity: string;
  onSelectCity: (city: string) => void;
  activeNavTab: 'showing' | 'upcoming' | 'theatres' | 'concessions' | 'profile';
  onSelectNavTab: (tab: 'showing' | 'upcoming' | 'theatres' | 'concessions' | 'profile') => void;
  notifications: NotificationItem[];
  onOpenNotifications: () => void;
  userProfile: UserProfile;
  bookingCount: number;
  isLoggedIn?: boolean;
  onOpenAuthModal?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCity,
  onSelectCity,
  activeNavTab,
  onSelectNavTab,
  notifications,
  onOpenNotifications,
  userProfile,
  bookingCount,
  isLoggedIn = false,
  onOpenAuthModal,
  onLogout
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-[#080B11]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => onSelectNavTab('showing')}
          className="flex items-center gap-2.5 text-left text-white whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg p-1 -m-1"
          aria-label="Cinevo Home"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold shadow-md shadow-amber-500/10">
            <Film className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white group-hover:text-amber-300 transition-colors">
            CINEVO
          </span>
        </button>

        {/* Zone 2: 4-5 single-line clean text navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <button
            onClick={() => onSelectNavTab('showing')}
            className={`transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-white ${
              activeNavTab === 'showing' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Now Showing
            {activeNavTab === 'showing' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => onSelectNavTab('upcoming')}
            className={`transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-white ${
              activeNavTab === 'upcoming' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Upcoming
            {activeNavTab === 'upcoming' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => onSelectNavTab('theatres')}
            className={`transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-white ${
              activeNavTab === 'theatres' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Theatres
            {activeNavTab === 'theatres' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => onSelectNavTab('concessions')}
            className={`transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-white ${
              activeNavTab === 'concessions' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            Concessions
            {activeNavTab === 'concessions' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" />
            )}
          </button>

          <button
            onClick={() => onSelectNavTab('profile')}
            className={`transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-white flex items-center gap-1.5 ${
              activeNavTab === 'profile' ? 'text-amber-400 font-semibold' : ''
            }`}
          >
            <span>My Bookings</span>
            {bookingCount > 0 && (
              <span className="px-1.5 py-0.2 bg-amber-400/20 text-amber-300 rounded text-xs font-mono">
                {bookingCount}
              </span>
            )}
            {activeNavTab === 'profile' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 rounded-full" />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action or action bar */}
        <div className="flex items-center gap-3 shrink-0">
          {/* City selector dropdown */}
          <div className="relative flex items-center">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
            <select
              value={currentCity}
              onChange={(e) => onSelectCity(e.target.value)}
              className="bg-white/5 border border-white/10 hover:border-white/20 text-slate-200 text-xs font-medium pl-8 pr-3 py-1.5 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-400 transition-colors"
              aria-label="Select cinema city location"
            >
              {CITIES.map((city) => (
                <option key={city} value={city} className="bg-slate-900 text-slate-200">
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Push notification alerts trigger button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
            aria-label={`View notifications, ${unreadCount} unread`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>

          {/* Login or Profile button */}
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectNavTab('profile')}
                className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                  activeNavTab === 'profile'
                    ? 'bg-amber-400 text-black border-amber-400'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:border-white/20'
                }`}
                aria-label="User profile and dashboard"
              >
                <div className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center text-[10px] font-bold">
                  {userProfile.name.charAt(0)}
                </div>
                <span className="hidden sm:inline font-mono">{userProfile.name}</span>
              </button>

              {onLogout && (
                <button
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-red-400 hover:border-red-400/40 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In / Join</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
