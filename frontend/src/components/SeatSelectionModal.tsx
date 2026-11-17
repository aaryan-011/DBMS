import React, { useState, useEffect } from 'react';
import { X, Clock, Armchair, ChevronRight, AlertCircle, Info, ShieldCheck } from 'lucide-react';
import { Movie, Cinema, Showtime, Seat, SeatTier } from '../types/cinema';
import { generateHallSeats } from '../data/mockCinemaData';
import { formatHoldTimer } from '../utils/bookingCalculations';

interface SeatSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  onProceedToConcessions: (selectedSeats: Seat[]) => void;
}

export const SeatSelectionModal: React.FC<SeatSelectionModalProps> = ({
  isOpen,
  onClose,
  movie,
  cinema,
  showtime,
  onProceedToConcessions,
}) => {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [holdTimerSeconds, setHoldTimerSeconds] = useState<number>(480); // 8 minutes
  const [liveTrafficNotification, setLiveTrafficNotification] = useState<string | null>(null);

  // Initialize seats on open or showtime change
  useEffect(() => {
    if (isOpen && showtime) {
      setSeats(generateHallSeats(showtime));
      setSelectedSeatIds([]);
      setHoldTimerSeconds(480);
    }
  }, [isOpen, showtime]);

  // Hold timer countdown
  useEffect(() => {
    if (!isOpen || selectedSeatIds.length === 0) return;

    const interval = setInterval(() => {
      setHoldTimerSeconds((prev) => {
        if (prev <= 1) {
          // Timer expired - release selections
          setSelectedSeatIds([]);
          setLiveTrafficNotification('Hold expired. Seats released back to the hall.');
          return 480;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, selectedSeatIds.length]);

  // Real-time concurrent activity simulation
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setSeats((currentSeats) => {
        // Find available seats that aren't selected
        const availableIndexes = currentSeats
          .map((s, idx) => (!selectedSeatIds.includes(s.id) && s.status === 'available' ? idx : -1))
          .filter((idx) => idx !== -1);

        if (availableIndexes.length > 5) {
          const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
          const targetSeat = currentSeats[randomIndex];

          const updated = [...currentSeats];
          updated[randomIndex] = { ...targetSeat, status: 'occupied' };

          setLiveTrafficNotification(`Seat ${targetSeat.id} reserved by another patron`);
          setTimeout(() => setLiveTrafficNotification(null), 3500);

          return updated;
        }
        return currentSeats;
      });
    }, 14000);

    return () => clearInterval(interval);
  }, [isOpen, selectedSeatIds]);

  if (!isOpen) return null;

  const toggleSeat = (seat: Seat) => {
    if (seat.status === 'occupied') return;

    if (selectedSeatIds.includes(seat.id)) {
      setSelectedSeatIds((prev) => prev.filter((id) => id !== seat.id));
    } else {
      if (selectedSeatIds.length >= 8) {
        setLiveTrafficNotification('Maximum 8 tickets per booking transaction');
        setTimeout(() => setLiveTrafficNotification(null), 3000);
        return;
      }
      setSelectedSeatIds((prev) => [...prev, seat.id]);
    }
  };

  const selectedSeatsList = seats.filter((s) => selectedSeatIds.includes(s.id));
  const subtotal = selectedSeatsList.reduce((acc, s) => acc + s.price, 0);

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex flex-col justify-between"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Seat Selection"
    >
      {/* Top Header */}
      <div className="bg-[#0A0D14]/95 border-b border-white/10 px-4 sm:px-8 py-3.5 sticky top-0 z-20 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
            <span>{cinema.name}</span>
            <span aria-hidden="true">·</span>
            <span>{showtime.hall}</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white font-display">
            {movie.title}
          </h2>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span>{showtime.date}</span>
            <span aria-hidden="true">·</span>
            <span className="text-white font-semibold">{showtime.time}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-300">{showtime.format}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {selectedSeatIds.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-mono">
              <Clock className="w-3.5 h-3.5" />
              <span>Seats locked: {formatHoldTimer(holdTimerSeconds)}</span>
            </div>
          )}

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close seat selection"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Seating Hall */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 flex flex-col items-center">
        {/* Live Traffic Toast */}
        {liveTrafficNotification && (
          <div className="mb-4 px-4 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-slate-300 text-xs flex items-center gap-2 shadow-lg animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{liveTrafficNotification}</span>
          </div>
        )}

        {/* Screen Visualizer */}
        <div className="w-full max-w-2xl mb-12 flex flex-col items-center">
          <div className="w-full h-2.5 rounded-t-full bg-gradient-to-r from-transparent via-amber-400/70 to-transparent shadow-[0_0_25px_rgba(251,191,36,0.5)]" />
          <svg className="w-full h-8 overflow-visible opacity-50" viewBox="0 0 400 20">
            <path
              d="M 20 20 Q 200 0 380 20"
              fill="none"
              stroke="rgba(251, 191, 36, 0.4)"
              strokeWidth="2"
            />
          </svg>
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mt-1">
            All Eyes This Way · Curved Laser Cinema Screen
          </span>
        </div>

        {/* Seat Grid */}
        <div className="w-full overflow-x-auto pb-6">
          <div className="min-w-[680px] flex flex-col items-center space-y-2.5">
            {rows.map((rowLetter) => {
              const rowSeats = seats.filter((s) => s.row === rowLetter);
              const tier = rowSeats[0]?.tier || 'standard';
              const price = rowSeats[0]?.price || 0;

              return (
                <div key={rowLetter} className="flex items-center gap-4">
                  {/* Row Label */}
                  <span className="w-6 text-center text-xs font-mono font-medium text-slate-500">
                    {rowLetter}
                  </span>

                  {/* Seats in Row with Middle Aisle */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Left block (1-6) */}
                    <div className="flex items-center gap-1.5">
                      {rowSeats.slice(0, 6).map((seat) => {
                        const isSelected = selectedSeatIds.includes(seat.id);
                        const isOccupied = seat.status === 'occupied';

                        return (
                          <button
                            key={seat.id}
                            onClick={() => toggleSeat(seat)}
                            disabled={isOccupied}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-[10px] sm:text-xs font-mono font-medium transition-all ${
                              isSelected
                                ? 'bg-amber-400 text-black shadow-md shadow-amber-400/30 scale-105 font-bold ring-2 ring-amber-300'
                                : isOccupied
                                ? 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed opacity-40'
                                : tier === 'vip'
                                ? 'bg-purple-950/40 border border-purple-500/40 text-purple-200 hover:border-amber-400 hover:text-white'
                                : tier === 'premium'
                                ? 'bg-blue-950/30 border border-blue-500/30 text-blue-200 hover:border-amber-400 hover:text-white'
                                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-amber-400 hover:text-white'
                            }`}
                            aria-label={`Seat ${seat.id}, Tier: ${tier}, Price: $${seat.price.toFixed(2)}, ${
                              isOccupied ? 'Occupied' : isSelected ? 'Selected' : 'Available'
                            }`}
                          >
                            {seat.number}
                          </button>
                        );
                      })}
                    </div>

                    {/* Middle Aisle Gap */}
                    <div className="w-6 sm:w-8 text-center text-[9px] font-mono text-slate-600">
                      |
                    </div>

                    {/* Right block (7-12) */}
                    <div className="flex items-center gap-1.5">
                      {rowSeats.slice(6, 12).map((seat) => {
                        const isSelected = selectedSeatIds.includes(seat.id);
                        const isOccupied = seat.status === 'occupied';

                        return (
                          <button
                            key={seat.id}
                            onClick={() => toggleSeat(seat)}
                            disabled={isOccupied}
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-[10px] sm:text-xs font-mono font-medium transition-all ${
                              isSelected
                                ? 'bg-amber-400 text-black shadow-md shadow-amber-400/30 scale-105 font-bold ring-2 ring-amber-300'
                                : isOccupied
                                ? 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed opacity-40'
                                : tier === 'vip'
                                ? 'bg-purple-950/40 border border-purple-500/40 text-purple-200 hover:border-amber-400 hover:text-white'
                                : tier === 'premium'
                                ? 'bg-blue-950/30 border border-blue-500/30 text-blue-200 hover:border-amber-400 hover:text-white'
                                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-amber-400 hover:text-white'
                            }`}
                            aria-label={`Seat ${seat.id}, Tier: ${tier}, Price: $${seat.price.toFixed(2)}, ${
                              isOccupied ? 'Occupied' : isSelected ? 'Selected' : 'Available'
                            }`}
                          >
                            {seat.number}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tier indicator on the right */}
                  <span className="w-12 text-[11px] font-mono text-slate-400 text-right">
                    ${price.toFixed(0)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 py-3 px-6 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-900 border border-slate-700" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-amber-400 text-black font-bold text-[9px] flex items-center justify-center">
              ✓
            </div>
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-white/5 border border-white/5 opacity-40" />
            <span>Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-950/50 border border-purple-500/50" />
            <span>VIP Recliner ($28-$32)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-blue-950/40 border border-blue-500/40" />
            <span>Premium Club ($22-$25)</span>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="bg-[#0D121D] border-t border-white/10 px-4 sm:px-8 py-4 sticky bottom-0 z-20">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <span className="text-xs text-slate-400 block">Selected Seats</span>
              {selectedSeatsList.length === 0 ? (
                <span className="text-xs text-slate-500">No seats chosen yet</span>
              ) : (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {selectedSeatsList.map((s) => (
                    <span
                      key={s.id}
                      className="px-2 py-0.5 rounded bg-white/10 text-white font-mono text-xs font-semibold"
                    >
                      {s.id}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {selectedSeatsList.length > 0 && (
              <div className="border-l border-white/10 pl-4">
                <span className="text-xs text-slate-400 block">Subtotal</span>
                <span className="text-lg font-bold text-white font-mono tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>

            <button
              onClick={() => onProceedToConcessions(selectedSeatsList)}
              disabled={selectedSeatsList.length === 0}
              className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                selectedSeatsList.length > 0
                  ? 'bg-amber-400 hover:bg-amber-300 text-black shadow-lg shadow-amber-400/20'
                  : 'bg-white/10 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>Proceed to Concessions & Checkout</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
