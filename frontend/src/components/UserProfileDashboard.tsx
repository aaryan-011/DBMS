import React, { useState } from 'react';
import { 
  User, Ticket, CreditCard, Bell, Shield, Award, 
  Trash2, QrCode, ExternalLink, Check, AlertTriangle, 
  Film, Smartphone, Sparkles, Plus, Clock, RefreshCw
} from 'lucide-react';
import { UserProfile, Booking, Movie } from '../types/cinema';

interface UserProfileDashboardProps {
  userProfile: UserProfile;
  bookings: Booking[];
  movies: Movie[];
  onUpdateProfile: (updated: UserProfile) => void;
  onCancelBooking: (bookingId: string) => void;
  onViewBookingTicket: (booking: Booking) => void;
  onSendTestNotification: () => void;
  onRequestPushPermission: () => Promise<void>;
}

export const UserProfileDashboard: React.FC<UserProfileDashboardProps> = ({
  userProfile,
  bookings,
  movies,
  onUpdateProfile,
  onCancelBooking,
  onViewBookingTicket,
  onSendTestNotification,
  onRequestPushPermission,
}) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'cards' | 'alerts' | 'perks' | 'security'>('bookings');
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [newUpiInput, setNewUpiInput] = useState('');
  const [isAddingUpi, setIsAddingUpi] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleToggleWatchlist = (movieId: string) => {
    const exists = userProfile.watchlistMovieIds.includes(movieId);
    const updatedIds = exists
      ? userProfile.watchlistMovieIds.filter(id => id !== movieId)
      : [...userProfile.watchlistMovieIds, movieId];

    onUpdateProfile({
      ...userProfile,
      watchlistMovieIds: updatedIds,
    });
    showFeedback(exists ? 'Removed from release alerts' : 'Added to release alerts');
  };

  const handleAddUpi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpiInput.trim() || !newUpiInput.includes('@')) {
      showFeedback('Please enter a valid UPI address (e.g. name@bank)');
      return;
    }
    onUpdateProfile({
      ...userProfile,
      savedUpiIds: [...userProfile.savedUpiIds, newUpiInput.trim()],
    });
    setNewUpiInput('');
    setIsAddingUpi(false);
    showFeedback('Saved new UPI ID');
  };

  const handleDeleteCard = (cardId: string) => {
    onUpdateProfile({
      ...userProfile,
      savedCards: userProfile.savedCards.filter(c => c.id !== cardId),
    });
    showFeedback('Card removed');
  };

  const handleDeleteUpi = (upiId: string) => {
    onUpdateProfile({
      ...userProfile,
      savedUpiIds: userProfile.savedUpiIds.filter(u => u !== upiId),
    });
    showFeedback('UPI address removed');
  };

  const handleConfirmCancel = (id: string) => {
    onCancelBooking(id);
    setCancelModalId(null);
    showFeedback('Booking cancelled. 100% refund initiated to original payment source.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Feedback Toast */}
      {feedbackMsg && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-amber-400 text-black font-semibold text-xs shadow-xl animate-fade-in flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* User Header Profile Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-black flex items-center justify-center font-bold text-2xl shadow-lg shadow-amber-500/20">
            {userProfile.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-display">
                {userProfile.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 text-[11px] font-mono font-semibold">
                {userProfile.membershipTier}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              {userProfile.email} · {userProfile.phone}
            </p>
          </div>
        </div>

        {/* Loyalty Points Capsule */}
        <div className="flex items-center gap-6 p-4 rounded-xl bg-white/[0.03] border border-white/5 sm:shrink-0">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
              Cinevo Rewards Club
            </span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-2xl font-bold text-amber-400 font-mono tabular-nums">
                {userProfile.loyaltyPoints}
              </span>
              <span className="text-xs text-slate-400 font-mono">pts</span>
            </div>
          </div>
          <button
            onClick={() => showFeedback('Voucher code POPCORN unlocked for 100% free concession!')}
            className="px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 text-xs font-semibold border border-amber-400/30 transition-colors"
          >
            Redeem Perks
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 overflow-x-auto pb-px">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`pb-3 px-4 text-xs font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'bookings'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Ticket className="w-3.5 h-3.5" />
          <span>My Tickets & Bookings ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('cards')}
          className={`pb-3 px-4 text-xs font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'cards'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Payment Methods</span>
        </button>

        <button
          onClick={() => setActiveTab('alerts')}
          className={`pb-3 px-4 text-xs font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'alerts'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>Release Push Alerts</span>
        </button>

        <button
          onClick={() => setActiveTab('perks')}
          className={`pb-3 px-4 text-xs font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'perks'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Club Perks & Tier</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`pb-3 px-4 text-xs font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'security'
              ? 'border-amber-400 text-amber-400 font-semibold'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Security & Sessions</span>
        </button>
      </div>

      {/* Tab 1: Bookings */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-white/[0.02] border border-white/5">
              <Ticket className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white mb-1">No Bookings Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
                Explore currently showing blockbusters or upcoming 70mm premieres to reserve your luxury seats.
              </p>
            </div>
          ) : (
            bookings.map((booking) => {
              const isConfirmed = booking.payment.status === 'confirmed';

              return (
                <div
                  key={booking.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase ${
                        isConfirmed ? 'bg-emerald-400/20 text-emerald-300' : 'bg-red-400/20 text-red-300'
                      }`}>
                        {booking.payment.status}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="font-mono text-slate-400 text-[11px]">
                        Ref: {booking.bookingRef}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="font-mono text-slate-400 text-[11px]">
                        {new Date(booking.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-display">
                      {booking.movie.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                      <span className="text-amber-400">{booking.cinema.name}</span>
                      <span>·</span>
                      <span>{booking.showtime.hall}</span>
                      <span>·</span>
                      <span className="text-white font-semibold">
                        {booking.showtime.date} at {booking.showtime.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-xs text-slate-400">Seats:</span>
                      {booking.seats.map((s) => (
                        <span
                          key={s.id}
                          className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-xs font-semibold"
                        >
                          {s.id}
                        </span>
                      ))}
                      {booking.concessions.length > 0 && (
                        <span className="text-xs text-slate-400 ml-2">
                          + {booking.concessions.length} snack item(s)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/5">
                    {isConfirmed && (
                      <>
                        <button
                          onClick={() => onViewBookingTicket(booking)}
                          className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                          <span>View Digital Pass</span>
                        </button>

                        <button
                          onClick={() => setCancelModalId(booking.id)}
                          className="px-3 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-300 text-xs font-medium transition-colors border border-white/10"
                        >
                          Cancel Booking
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Saved Payment Methods */}
      {activeTab === 'cards' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Cards */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white font-display">
                  Saved Credit & Debit Cards
                </h3>
                <CreditCard className="w-4 h-4 text-slate-500" />
              </div>

              <div className="space-y-3">
                {userProfile.savedCards.map((card) => (
                  <div
                    key={card.id}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white font-mono">
                        {card.brand} ending in {card.last4}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                        Expires {card.expiry} · {card.holderName}
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteCard(card.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                      aria-label="Delete card"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* UPI IDs */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white font-display">
                  Saved UPI Addresses (VPA)
                </h3>
                <Smartphone className="w-4 h-4 text-slate-500" />
              </div>

              <div className="space-y-3">
                {userProfile.savedUpiIds.map((upi) => (
                  <div
                    key={upi}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div className="font-mono text-white font-medium">
                      {upi}
                    </div>

                    <button
                      onClick={() => handleDeleteUpi(upi)}
                      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                      aria-label="Delete UPI"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {isAddingUpi ? (
                  <form onSubmit={handleAddUpi} className="flex gap-2 pt-2">
                    <input
                      type="text"
                      placeholder="e.g. mobile@upi"
                      value={newUpiInput}
                      onChange={(e) => setNewUpiInput(e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-amber-400 text-black text-xs font-bold"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingUpi(false)}
                      className="px-2 py-1.5 text-slate-400 hover:text-white text-xs"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsAddingUpi(true)}
                    className="w-full py-2.5 rounded-xl border border-dashed border-white/10 hover:border-amber-400/50 text-slate-400 hover:text-white text-xs transition-colors flex items-center justify-center gap-1.5 font-mono"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New UPI ID</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Alerts & Notification Center */}
      {activeTab === 'alerts' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
              <div>
                <h3 className="text-base font-bold text-white font-display">
                  Web Push Notification Integration
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Real browser push notifications dispatched the millisecond tickets go live.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onRequestPushPermission}
                  className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors shadow-sm"
                >
                  Grant Web Push Permission
                </button>
                <button
                  onClick={onSendTestNotification}
                  className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-mono border border-white/10 transition-colors"
                >
                  Simulate Push Alert
                </button>
              </div>
            </div>

            {/* Upcoming Release Subscriptions */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                Upcoming Blockbuster Watchlist & Release Notifications
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {movies.filter(m => m.isUpcoming).map((movie) => {
                  const isSubscribed = userProfile.watchlistMovieIds.includes(movie.id);

                  return (
                    <div
                      key={movie.id}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <h5 className="text-sm font-semibold text-white">
                          {movie.title}
                        </h5>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                          Releasing {movie.releaseDate} · {movie.director}
                        </p>
                      </div>

                      <button
                        onClick={() => handleToggleWatchlist(movie.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          isSubscribed
                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                            : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                        }`}
                      >
                        {isSubscribed ? 'Alert Active ✓' : 'Notify Me'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Perks & Membership */}
      {activeTab === 'perks' && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-white/5">
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                Cinevo Black Label VIP Benefits
              </h3>
              <p className="text-xs text-slate-400">
                Tier renewal guaranteed through October 2027
              </p>
            </div>
            <Award className="w-8 h-8 text-amber-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <span className="text-amber-400 text-xs font-bold font-mono">01. ZERO CONVENIENCE FEES</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Enjoy 100% waiver of convenience surcharges on all IMAX 70mm and VIP Recliner screenings with code CINEVO20.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <span className="text-amber-400 text-xs font-bold font-mono">02. COMPLIMENTARY CONCESSION</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Free Umbrian White Truffle Popcorn tub on every Friday evening premiere booking with code POPCORN.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <span className="text-amber-400 text-xs font-bold font-mono">03. 24-HOUR ADVANCE WINDOW</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Private seat reservation locks open 24 hours before general public sale for Christopher Nolan & Denis Villeneuve releases.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Security */}
      {activeTab === 'security' && (
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
          <h3 className="text-base font-bold text-white font-display">
            Account Security & Authenticated Sessions
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div>
                <div className="text-xs font-semibold text-white">Biometric Passkey Authentication</div>
                <div className="text-[11px] text-slate-400">Use Touch ID / Face ID for instant booking approvals</div>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-semibold">Active ✓</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div>
                <div className="text-xs font-semibold text-white">Active Device Session</div>
                <div className="text-[11px] text-slate-400">Current Web Session (Secure Chrome Browser)</div>
              </div>
              <span className="text-xs font-mono text-slate-400">IP: Protected · Mumbai</span>
            </div>
          </div>
        </div>
      )}

      {/* Cancellation Confirmation Modal */}
      {cancelModalId && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#0E131E] border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>

            <div>
              <h4 className="text-base font-bold text-white font-display">
                Cancel Movie Reservation?
              </h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Your reserved seats will be instantly released back to other patrons. 100% of your payment will be refunded to your original payment method.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setCancelModalId(null)}
                className="flex-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-semibold"
              >
                Keep Booking
              </button>
              <button
                onClick={() => handleConfirmCancel(cancelModalId)}
                className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-400 text-white text-xs font-bold"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
