import React, { useState } from 'react';
import { X, QrCode, Download, Calendar, Share2, Check, Sparkles, MapPin, Film, Clock } from 'lucide-react';
import { Booking } from '../types/cinema';

interface TicketPassModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onGoToProfile: () => void;
}

export const TicketPassModal: React.FC<TicketPassModalProps> = ({
  booking,
  isOpen,
  onClose,
  onGoToProfile,
}) => {
  const [copiedShare, setCopiedShare] = useState(false);

  if (!isOpen || !booking) return null;

  const { movie, cinema, showtime, seats, concessions, priceBreakdown, payment, bookingRef } = booking;

  const handleShare = () => {
    navigator.clipboard.writeText(
      `Cinevo Digital Pass: ${movie.title} at ${cinema.name} on ${showtime.date} at ${showtime.time}. Ref: ${bookingRef}`
    );
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Cinevo//Cinema Booking//EN
BEGIN:VEVENT
SUMMARY:${movie.title} - ${showtime.format}
DESCRIPTION:Cinema: ${cinema.name}\\nScreen: ${showtime.hall}\\nSeats: ${seats.map(s => s.id).join(', ')}\\nBooking Ref: ${bookingRef}
LOCATION:${cinema.address}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Cinevo_${movie.title.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Digital Cinema Pass"
    >
      <div className="relative w-full max-w-md bg-[#0F1420] border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Glow Accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500" />

        {/* Top bar */}
        <div className="p-4 px-6 flex items-center justify-between border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase">
              Confirmed E-Ticket Pass
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close pass"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Pass Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Film & Format Header */}
          <div>
            <div className="text-[11px] font-mono text-amber-400 uppercase tracking-wider mb-1">
              {showtime.format} · {showtime.hall}
            </div>
            <h2 className="text-2xl font-bold text-white font-display leading-tight">
              {movie.title}
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{cinema.name}</span>
            </div>
          </div>

          {/* Showtime & Seat Block */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block mb-0.5">
                Date & Time
              </span>
              <span className="text-xs font-bold text-white font-mono block">
                {showtime.date}
              </span>
              <span className="text-sm font-bold text-amber-400 font-mono">
                {showtime.time}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 block mb-0.5">
                Reserved Seats
              </span>
              <div className="flex flex-wrap gap-1 mt-0.5">
                {seats.map((s) => (
                  <span
                    key={s.id}
                    className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-mono text-xs font-bold"
                  >
                    {s.id}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Concessions Voucher if present */}
          {concessions.length > 0 && (
            <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 block mb-1">
                Concessions Pre-ordered
              </span>
              <div className="space-y-0.5 text-slate-300 font-mono text-[11px]">
                {concessions.map((c) => (
                  <div key={c.item.id} className="flex justify-between">
                    <span>{c.quantity}x {c.item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* QR Code & Barcode Section */}
          <div className="p-5 rounded-xl bg-white text-slate-900 flex flex-col items-center justify-center text-center shadow-inner">
            <QrCode className="w-32 h-32 text-slate-900" />
            <span className="text-[11px] font-mono font-bold tracking-widest mt-2 uppercase">
              {bookingRef}
            </span>
            <span className="text-[9px] text-slate-500 font-mono mt-0.5">
              SCAN AT AUDITORIUM USHER TURNSTILE
            </span>
          </div>

          {/* Transaction Metadata */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/5">
            <span>TXN: {payment.transactionId}</span>
            <span className="text-white font-bold tabular-nums">
              Paid: ${priceBreakdown.grandTotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-[#0A0D14] border-t border-white/10 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDownloadCalendar}
              className="py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-white/10"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Add to Calendar</span>
            </button>

            <button
              onClick={handleShare}
              className="py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-white/10"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-amber-400" />}
              <span>{copiedShare ? 'Copied Link!' : 'Share Pass'}</span>
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              onGoToProfile();
            }}
            className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors shadow-md"
          >
            View in Profile Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
