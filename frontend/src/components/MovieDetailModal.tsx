import React, { useState } from 'react';
import { X, Clock, Play, MapPin, Film, Star, ChevronRight, Shield, Award } from 'lucide-react';
import { Movie, Cinema, Showtime } from '../types/cinema';
import { generateShowtimesForMovie } from '../data/mockCinemaData';
import { CinemaPoster } from './CinemaPoster';

interface MovieDetailModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  cinemas: Cinema[];
  onSelectShowtime: (movie: Movie, cinema: Cinema, showtime: Showtime) => void;
}

export const MovieDetailModal: React.FC<MovieDetailModalProps> = ({
  movie,
  isOpen,
  onClose,
  cinemas,
  onSelectShowtime,
}) => {
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedCinemaId, setSelectedCinemaId] = useState(cinemas[0]?.id || '');
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  if (!isOpen || !movie) return null;

  const currentCinema = cinemas.find(c => c.id === selectedCinemaId) || cinemas[0];
  const allShowtimes = generateShowtimesForMovie(movie.id, currentCinema.id);

  // Group showtimes by date
  const uniqueDates = Array.from(new Set(allShowtimes.map(s => s.date)));
  const currentDate = uniqueDates[selectedDateIndex] || uniqueDates[0];
  const activeShowtimes = allShowtimes.filter(s => s.date === currentDate);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.title} Details & Showtimes`}
    >
      <div className="relative w-full max-w-4xl bg-[#0D121D] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header / Banner Area */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-white/[0.04] to-transparent border-b border-white/10">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors z-20"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Poster mini thumbnail */}
            <div className="w-28 sm:w-36 shrink-0 shadow-xl rounded-xl overflow-hidden border border-white/10">
              <CinemaPoster movie={movie} />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
                <span>{movie.formats.join(' · ')}</span>
                <span className="text-slate-600">·</span>
                <span>{movie.runtimeMinutes} MINS</span>
                <span className="text-slate-600">·</span>
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">
                  {movie.rating}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display mb-2">
                {movie.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed line-clamp-3">
                {movie.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{movie.criticsScore}% Critics Score</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{movie.audienceScore}% Audience Score</span>
                </div>
                <div>
                  <span className="text-slate-500">Directed by:</span> {movie.director}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content & Showtime Picker */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Cinema Location Selector */}
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
              Select Theatre
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cinemas.map((cinema) => (
                <button
                  key={cinema.id}
                  onClick={() => setSelectedCinemaId(cinema.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedCinemaId === cinema.id
                      ? 'bg-amber-400/10 border-amber-400 text-white'
                      : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="text-xs font-semibold text-white mb-0.5">
                    {cinema.name}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{cinema.area} · {cinema.distanceKm} km away</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selector */}
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
              Select Date
            </label>
            <div className="flex items-center gap-2">
              {uniqueDates.map((dateStr, idx) => {
                const dateObj = new Date(dateStr + 'T00:00:00');
                const dayName = idx === 0 ? 'Today' : idx === 1 ? 'Tomorrow' : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                const monthDay = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

                return (
                  <button
                    key={dateStr}
                    onClick={() => setSelectedDateIndex(idx)}
                    className={`py-2 px-4 rounded-xl border text-center transition-all ${
                      selectedDateIndex === idx
                        ? 'bg-amber-400 text-black border-amber-400 font-bold shadow-md shadow-amber-400/20'
                        : 'bg-white/[0.02] border-white/10 text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-wider font-mono">
                      {dayName}
                    </div>
                    <div className="text-xs font-mono">
                      {monthDay}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showtimes Grid */}
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
              Available Sessions & Formats
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activeShowtimes.map((st) => (
                <button
                  key={st.id}
                  onClick={() => onSelectShowtime(movie, currentCinema, st)}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400 hover:bg-amber-400/5 transition-all text-left group"
                >
                  <div className="text-base font-bold text-white font-mono group-hover:text-amber-400 transition-colors">
                    {st.time}
                  </div>
                  <div className="text-[11px] font-semibold text-amber-300/90 font-mono mt-0.5">
                    {st.format}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">
                    {st.hall}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-white/5 flex items-center justify-between">
                    <span>From ${st.pricing.standard}</span>
                    <ChevronRight className="w-3 h-3 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Cast & Crew Preview */}
          <div className="pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Principal Cast & Creative Leads
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {movie.cast.map((c) => (
                <div key={c.name} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <div className="text-xs font-semibold text-white font-display">{c.name}</div>
                  <div className="text-[11px] text-slate-400">{c.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
