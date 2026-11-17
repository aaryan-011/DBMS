import React, { useState } from 'react';
import { X, CreditCard, QrCode, ShieldCheck, Lock, CheckCircle2, Smartphone, Landmark, ArrowLeft, Tag } from 'lucide-react';
import { Movie, Cinema, Showtime, Seat, ConcessionItem, UserProfile, Booking } from '../types/cinema';
import { computeOrderPricing, generateBookingReference } from '../utils/bookingCalculations';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToSeats: () => void;
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  seats: Seat[];
  concessions: { item: ConcessionItem; quantity: number }[];
  userProfile: UserProfile;
  onPaymentSuccess: (booking: Booking) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onBackToSeats,
  movie,
  cinema,
  showtime,
  seats,
  concessions,
  userProfile,
  onPaymentSuccess,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'applepay' | 'netbanking'>('upi');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [cardHolder, setCardHolder] = useState(userProfile.name.toUpperCase());

  // UPI state
  const [upiId, setUpiId] = useState(userProfile.savedUpiIds[0] || 'aniruddha@okhdfcbank');

  // Contact info
  const [customerEmail, setCustomerEmail] = useState(userProfile.email);
  const [customerPhone, setCustomerPhone] = useState(userProfile.phone);

  // Promo code
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoStatus, setPromoStatus] = useState<string | null>(null);

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<string>('');

  if (!isOpen) return null;

  const pricing = computeOrderPricing(seats, concessions, appliedPromo);

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    setAppliedPromo(promoCode.trim().toUpperCase());
    setPromoStatus('Promo applied successfully');
  };

  const handleUseDemoCard = () => {
    setCardNumber('4242 •••• •••• 4242');
    setCardExpiry('12/28');
    setCardCvv('742');
    setCardHolder('ANIRUDDHA M');
  };

  const handleExecutePayment = () => {
    setIsProcessing(true);
    setProcessingStep('Authorizing secure transaction with bank gateway...');

    setTimeout(() => {
      setProcessingStep('Verifying digital seat allocations and locks...');
      setTimeout(() => {
        setProcessingStep('Issuing cryptographic QR cinema pass...');
        setTimeout(() => {
          setIsProcessing(false);

          const newBooking: Booking = {
            id: `bk-${Date.now()}`,
            bookingRef: generateBookingReference(),
            movie,
            cinema,
            showtime,
            seats,
            concessions,
            priceBreakdown: pricing,
            payment: {
              method: paymentMethod,
              transactionId: `TXN-${Math.floor(100000000 + Math.random() * 900000000)}`,
              paidAt: Date.now(),
              status: 'confirmed',
            },
            customer: {
              name: userProfile.name,
              email: customerEmail,
              phone: customerPhone,
            },
            qrCodeToken: `CINEVO-${movie.id}-${showtime.id}-${seats.map(s => s.id).join('')}-${Date.now()}`,
            createdAt: Date.now(),
          };

          onPaymentSuccess(newBooking);
        }, 600);
      }, 700);
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Secure Checkout"
    >
      <div className="relative w-full max-w-4xl bg-[#0C101A] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Payment Details & Gateway */}
        <div className="flex-1 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-white/10">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={onBackToSeats}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Hall Map</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
              <Lock className="w-3.5 h-3.5" />
              <span>256-bit TLS Encrypted</span>
            </div>
          </div>

          <h2 className="text-xl font-bold text-white mb-1 font-display">
            Select Payment Method
          </h2>
          <p className="text-xs text-slate-400 mb-6">
            Instant ticket delivery to {customerEmail}
          </p>

          {/* Payment Method Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            <button
              onClick={() => setPaymentMethod('upi')}
              className={`p-3 rounded-xl border text-left transition-all ${
                paymentMethod === 'upi'
                  ? 'bg-amber-400/10 border-amber-400 text-white shadow-sm'
                  : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <Smartphone className={`w-4 h-4 mb-2 ${paymentMethod === 'upi' ? 'text-amber-400' : ''}`} />
              <div className="text-xs font-semibold">UPI Instant</div>
              <div className="text-[10px] text-slate-500 font-mono">GPay / PhonePe</div>
            </button>

            <button
              onClick={() => setPaymentMethod('card')}
              className={`p-3 rounded-xl border text-left transition-all ${
                paymentMethod === 'card'
                  ? 'bg-amber-400/10 border-amber-400 text-white shadow-sm'
                  : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <CreditCard className={`w-4 h-4 mb-2 ${paymentMethod === 'card' ? 'text-amber-400' : ''}`} />
              <div className="text-xs font-semibold">Credit/Debit</div>
              <div className="text-[10px] text-slate-500 font-mono">Visa / MC / Amex</div>
            </button>

            <button
              onClick={() => setPaymentMethod('applepay')}
              className={`p-3 rounded-xl border text-left transition-all ${
                paymentMethod === 'applepay'
                  ? 'bg-amber-400/10 border-amber-400 text-white shadow-sm'
                  : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <Smartphone className={`w-4 h-4 mb-2 ${paymentMethod === 'applepay' ? 'text-amber-400' : ''}`} />
              <div className="text-xs font-semibold">Apple / Google</div>
              <div className="text-[10px] text-slate-500 font-mono">1-Tap Pay</div>
            </button>

            <button
              onClick={() => setPaymentMethod('netbanking')}
              className={`p-3 rounded-xl border text-left transition-all ${
                paymentMethod === 'netbanking'
                  ? 'bg-amber-400/10 border-amber-400 text-white shadow-sm'
                  : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <Landmark className={`w-4 h-4 mb-2 ${paymentMethod === 'netbanking' ? 'text-amber-400' : ''}`} />
              <div className="text-xs font-semibold">NetBanking</div>
              <div className="text-[10px] text-slate-500 font-mono">Direct Bank</div>
            </button>
          </div>

          {/* Form Content By Method */}
          {paymentMethod === 'upi' && (
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/5 space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Simulated Dynamic QR Code */}
                <div className="p-3 bg-white rounded-xl shadow-md shrink-0 flex flex-col items-center">
                  <div className="w-28 h-28 bg-slate-900 rounded-lg flex items-center justify-center text-white p-2">
                    <QrCode className="w-24 h-24 text-slate-900 bg-white p-1 rounded" />
                  </div>
                  <span className="text-[9px] font-mono text-slate-900 font-semibold mt-1">
                    Scan with any UPI App
                  </span>
                </div>

                <div className="flex-1 w-full space-y-2">
                  <label className="text-xs text-slate-400 block">
                    Or Enter Virtual Payment Address (VPA / UPI ID)
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@bank"
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                  />
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setUpiId('aniruddha@okhdfcbank')}
                      className="text-[11px] text-amber-400 hover:underline font-mono"
                    >
                      Use aniruddha@okhdfcbank
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <label className="text-xs text-slate-400">Card Number</label>
                <button
                  type="button"
                  onClick={handleUseDemoCard}
                  className="text-[11px] text-amber-400 hover:underline font-mono"
                >
                  Autofill Demo Card
                </button>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono tracking-wider focus:outline-none focus:border-amber-400"
                  placeholder="4242 4242 4242 4242"
                />
                <CreditCard className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Expires (MM/YY)</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Security CVV</label>
                  <input
                    type="password"
                    value={cardCvv}
                    maxLength={4}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                    placeholder="•••"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Cardholder Name</label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono uppercase focus:outline-none focus:border-amber-400"
                  placeholder="NAME ON CARD"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'applepay' && (
            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/10 text-center space-y-3">
              <Smartphone className="w-8 h-8 text-amber-400 mx-auto" />
              <h4 className="text-sm font-semibold text-white">Apple Pay / Google Pay Instant</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Authenticate with Face ID, Touch ID, or biometric passkey on your device for instant zero-friction checkout.
              </p>
            </div>
          )}

          {paymentMethod === 'netbanking' && (
            <div className="space-y-3">
              <label className="text-xs text-slate-400 block">Select Primary Bank</label>
              <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank) => (
                  <button
                    key={bank}
                    type="button"
                    className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-slate-300 hover:text-white hover:border-amber-400 text-left transition-colors font-mono text-[11px]"
                  >
                    {bank}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Contact Details Confirmation */}
          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">E-Ticket Recipient Email</label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Mobile SMS Updates</label>
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary & Execution */}
        <div className="w-full md:w-80 bg-[#090C14] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Booking Summary
              </span>
              <button
                onClick={onClose}
                className="p-1 rounded text-slate-400 hover:text-white"
                aria-label="Close checkout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Movie preview snippet */}
            <div className="mb-4 pb-4 border-b border-white/10">
              <h3 className="text-sm font-bold text-white font-display line-clamp-1">
                {movie.title}
              </h3>
              <p className="text-xs text-amber-400 font-mono mt-0.5">
                {showtime.format} · {showtime.hall}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {cinema.name}
              </p>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                {showtime.date} · {showtime.time}
              </p>
            </div>

            {/* Seats summary */}
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-slate-400">
                Seats ({seats.map((s) => s.id).join(', ')})
              </span>
              <span className="font-mono text-white font-medium tabular-nums">
                ${pricing.ticketsTotal.toFixed(2)}
              </span>
            </div>

            {/* Concessions */}
            {concessions.length > 0 && (
              <div className="py-2 border-t border-white/5 space-y-1">
                {concessions.map((c) => (
                  <div key={c.item.id} className="flex items-center justify-between text-xs text-slate-400">
                    <span className="truncate max-w-[150px]">
                      {c.quantity}x {c.item.name}
                    </span>
                    <span className="font-mono text-slate-300 tabular-nums">
                      ${(c.item.price * c.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Fees and Taxes */}
            <div className="pt-2 border-t border-white/5 space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center justify-between">
                <span>Convenience Fee</span>
                <span className="font-mono text-slate-300 tabular-nums">
                  ${pricing.convenienceFee.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Integrated GST / Tax</span>
                <span className="font-mono text-slate-300 tabular-nums">
                  ${pricing.taxes.toFixed(2)}
                </span>
              </div>

              {pricing.discount > 0 && (
                <div className="flex items-center justify-between text-emerald-400 font-medium">
                  <span>Promo Discount ({appliedPromo})</span>
                  <span className="font-mono tabular-nums">
                    -${pricing.discount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Promo Code Input */}
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Promo (e.g. CINEVO20)"
                  className="flex-1 bg-black/40 border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-white font-mono uppercase focus:outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-semibold transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoStatus && (
                <span className="text-[10px] text-emerald-400 font-mono mt-1 block">
                  {promoStatus}
                </span>
              )}
            </div>
          </div>

          {/* Grand Total & Action */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs text-slate-400">Grand Total</span>
              <span className="text-xl font-bold text-white font-mono tabular-nums">
                ${pricing.grandTotal.toFixed(2)}
              </span>
            </div>

            {isProcessing ? (
              <div className="w-full py-3 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                <span>{processingStep || 'Processing Payment...'}</span>
              </div>
            ) : (
              <button
                onClick={handleExecutePayment}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs transition-all shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Pay ${pricing.grandTotal.toFixed(2)} & Get Pass</span>
              </button>
            )}

            <p className="text-[10px] text-slate-500 text-center mt-2 font-mono">
              Instant refund guaranteed up to 2 hours before showtime
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
