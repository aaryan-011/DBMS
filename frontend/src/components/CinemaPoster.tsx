import React from 'react';
import { Movie } from '../types/cinema';
import { Film, Sparkles, Clock, Compass, Zap, Shield, Moon, Eye } from 'lucide-react';

interface CinemaPosterProps {
  movie: Movie;
  aspectRatio?: 'poster' | 'banner';
  showDetails?: boolean;
  className?: string;
}

export const CinemaPoster: React.FC<CinemaPosterProps> = ({
  movie,
  aspectRatio = 'poster',
  className = '',
}) => {
  const { posterArt, title, rating, runtimeMinutes, formats, isUpcoming } = movie;

  const renderIcon = () => {
    switch (posterArt.iconName) {
      case 'Compass':
        return <Compass className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      case 'Sparkles':
        return <Sparkles className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      case 'Clock':
        return <Clock className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      case 'Zap':
        return <Zap className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      case 'Shield':
        return <Shield className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      case 'Moon':
        return <Moon className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
      default:
        return <Film className="w-10 h-10 opacity-75" style={{ color: posterArt.accentColor }} />;
    }
  };

  if (aspectRatio === 'banner') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-white/10 ${className}`}
        style={{
          background: `linear-gradient(135deg, ${posterArt.gradientFrom} 0%, ${posterArt.monochromeBg} 60%, #05070B 100%)`,
        }}
      >
        {/* Subtle geometric pattern lines */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        {/* Atmospheric rim light glow */}
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: posterArt.accentColor }}
        />

        <div className="relative z-10 p-8 sm:p-12 flex flex-col justify-end min-h-[380px] sm:min-h-[440px]">
          <div className="flex items-center gap-3 text-xs tracking-wider uppercase font-semibold text-amber-400 mb-2">
            <span>{isUpcoming ? 'COMING SOON' : 'NOW SHOWING'}</span>
            <span aria-hidden="true">·</span>
            <span>{formats.join(' / ')}</span>
            <span aria-hidden="true">·</span>
            <span>{runtimeMinutes} MINS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3 max-w-2xl font-display">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mb-6 line-clamp-2">
            {movie.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="px-2.5 py-1 rounded bg-white/10 text-white font-mono font-medium">
              {rating}
            </span>
            <span>{movie.genres.join(', ')}</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400 font-medium font-mono">
              {movie.criticsScore}% Critics
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-400 font-medium font-mono">
              {movie.audienceScore}% Audience
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[3/4] overflow-hidden rounded-xl border border-white/10 flex flex-col justify-between p-5 transition-transform duration-300 group hover:scale-[1.01] hover:border-white/20 ${className}`}
      style={{
        background: `linear-gradient(160deg, ${posterArt.gradientFrom} 0%, ${posterArt.monochromeBg} 50%, #030508 100%)`,
      }}
    >
      {/* Dynamic ambient highlight */}
      <div
        className="absolute top-0 right-0 w-44 h-44 rounded-full blur-2xl opacity-25 pointer-events-none group-hover:opacity-40 transition-opacity"
        style={{ backgroundColor: posterArt.accentColor }}
      />

      {/* Top Header metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-wider text-slate-400 font-mono">
        <span className="px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-white text-[10px]">
          {rating}
        </span>
        <span className="uppercase text-slate-400 font-medium">
          {formats[0]}
        </span>
      </div>

      {/* Center Art Motif */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center p-3">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 shadow-lg"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            border: `1px solid ${posterArt.accentColor}33`,
            boxShadow: `0 8px 30px ${posterArt.accentColor}20`
          }}
        >
          {renderIcon()}
        </div>
        <p className="text-[10px] uppercase tracking-widest text-slate-400/80 font-mono mb-1">
          {posterArt.tagline}
        </p>
      </div>

      {/* Bottom Title & Specs */}
      <div className="relative z-10 pt-4 border-t border-white/5 bg-gradient-to-t from-black/80 to-transparent -mx-5 -mb-5 px-5 pb-5">
        <h3 className="font-display font-semibold text-lg text-white leading-snug group-hover:text-amber-300 transition-colors line-clamp-1">
          {title}
        </h3>
        
        <div className="flex items-center justify-between text-xs text-slate-400 mt-2 font-mono">
          <div className="flex items-center gap-1.5">
            <span className="text-amber-400 font-medium">★ {movie.criticsScore}%</span>
            <span className="text-slate-600">·</span>
            <span>{runtimeMinutes}m</span>
          </div>
          <span className="text-[11px] text-slate-400 truncate max-w-[90px]">
            {movie.genres[0]}
          </span>
        </div>
      </div>
    </div>
  );
};
