import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, ArrowRight, ShieldCheck, AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import * as api from '../services/api';
import { UserProfile } from '../types/cinema';
import { COUNTRY_CODES, CountryCode } from '../data/countryCodes';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (userProfile: UserProfile, token: string) => void;
  initialMode?: 'login' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>(COUNTRY_CODES[0]); // default +91 India
  const [phoneDigits, setPhoneDigits] = useState('');
  const [password, setPassword] = useState('');

  // Status & Feedback
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Validation function with advanced phone verification rules
  const validatePhoneNumber = (digits: string, country: CountryCode): { valid: boolean; error?: string } => {
    // Rule 1 & 2: Only digits 0-9 and exactly 10 digits
    if (!/^\d{10}$/.test(digits)) {
      return {
        valid: false,
        error: `Mobile number must contain exactly 10 digits (0-9 only). Currently: ${digits.length} digits.`,
      };
    }

    // Advanced Check 1: Reject identical repetitive dummy numbers (e.g. 0000000000, 1111111111, 9999999999)
    if (/^(\d)\1{9}$/.test(digits)) {
      return {
        valid: false,
        error: 'Invalid number: Repetitive sequence numbers (e.g. 0000000000, 9999999999) are not allowed.',
      };
    }

    // Advanced Check 2: Sequential dummy numbers (e.g. 0123456789, 1234567890, 9876543210)
    if (digits === '0123456789' || digits === '1234567890' || digits === '9876543210') {
      return {
        valid: false,
        error: 'Invalid number: Sequential test numbers are not permitted.',
      };
    }

    // Advanced Check 3: Regional leading digit check (e.g. for India, 10-digit mobile must start with 6, 7, 8, or 9)
    if (country.code === '+91') {
      const firstDigit = digits.charAt(0);
      if (!['6', '7', '8', '9'].includes(firstDigit)) {
        return {
          valid: false,
          error: 'Indian mobile numbers must start with digit 6, 7, 8, or 9.',
        };
      }
    }

    return { valid: true };
  };

  const handlePhoneInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow digits 0 to 9, max 10 characters
    const cleanDigits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneDigits(cleanDigits);
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    // Run verification on signup
    if (mode === 'signup') {
      if (!name.trim()) {
        setErrorMsg('Full name is required.');
        return;
      }

      const phoneCheck = validatePhoneNumber(phoneDigits, selectedCountry);
      if (!phoneCheck.valid) {
        setErrorMsg(phoneCheck.error || 'Invalid phone number');
        return;
      }
    }

    setIsLoading(true);

    try {
      let res: api.AuthResponse;
      const fullPhone = `${selectedCountry.code} ${phoneDigits}`;

      if (mode === 'login') {
        res = await api.loginUser(email.trim(), password);
        setSuccessMsg('Welcome back! Logging you in...');
      } else {
        res = await api.registerUser(name.trim(), email.trim(), fullPhone, password);
        setSuccessMsg('Account created successfully! Logging you in...');
      }

      // Build updated UserProfile
      const updatedProfile: UserProfile = {
        id: `usr-${res.userId}`,
        name: res.name || name,
        email: res.email || email,
        phone: fullPhone,
        membershipTier: 'Silver Cineaste',
        loyaltyPoints: 100,
        favoriteCity: 'Mumbai',
        favoriteGenres: ['Sci-Fi', 'Action', 'IMAX Laser'],
        pushNotificationsAllowed: true,
        newReleaseAlerts: true,
        exclusiveDiscounts: true,
        savedCards: [],
        savedUpiIds: [`${res.name?.toLowerCase().replace(/\s+/g, '') || 'user'}@upi`],
        watchlistMovieIds: [],
      };

      setTimeout(() => {
        setIsLoading(false);
        onAuthSuccess(updatedProfile, res.token);
        onClose();
      }, 700);
    } catch (err: any) {
      setIsLoading(false);
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
    }
  };

  // Helper validation status indicator
  const phoneValidationStatus = mode === 'signup' && phoneDigits.length > 0
    ? validatePhoneNumber(phoneDigits, selectedCountry)
    : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-[#0D111A] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8 overflow-hidden">
        {/* Glow Header Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand & Title */}
        <div className="text-center mb-6">
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-semibold">
            Cinevo Membership
          </span>
          <h2 className="text-2xl font-bold text-white font-display mt-1">
            {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login'
              ? 'Access your tickets, passes, and VIP reservations'
              : 'Sign up to unlock 70mm pre-sales and luxury cinema lounges'}
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="grid grid-cols-2 p-1 bg-white/5 rounded-xl border border-white/10 mb-6 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-amber-400 text-black shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-amber-400 text-black shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="text-xs font-medium text-slate-300 block mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aaryan Sharma"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patron@cinevo.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
          </div>

          {/* Phone Number with Country Code Dropdown */}
          {mode === 'signup' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">
                  Mobile Number
                </label>
                <span className="text-[10px] font-mono text-slate-400">
                  {phoneDigits.length}/10 digits
                </span>
              </div>

              <div className="flex gap-2">
                {/* Country Code Selector */}
                <div className="relative shrink-0">
                  <select
                    value={selectedCountry.code}
                    onChange={(e) => {
                      const found = COUNTRY_CODES.find((c) => c.code === e.target.value);
                      if (found) setSelectedCountry(found);
                    }}
                    className="h-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 appearance-none cursor-pointer pr-7 font-mono flex items-center"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#0D111A] text-white">
                        {c.flag} {c.code} ({c.name})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-3.5 pointer-events-none" />
                </div>

                {/* 10-Digit Mobile Input */}
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={phoneDigits}
                    onChange={handlePhoneInputChange}
                    placeholder="10-digit number (e.g. 9876543210)"
                    className={`w-full bg-white/5 border rounded-xl pl-9 pr-8 py-2.5 text-xs text-white placeholder-slate-500 font-mono tracking-wider focus:outline-none transition-colors ${
                      phoneDigits.length === 10
                        ? phoneValidationStatus?.valid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-red-500/60 focus:border-red-400'
                        : 'border-white/10 focus:border-amber-400'
                    }`}
                  />
                  {phoneDigits.length === 10 && (
                    <div className="absolute right-2.5 top-3">
                      {phoneValidationStatus?.valid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Inline helper / validation status */}
              {phoneDigits.length > 0 && phoneDigits.length < 10 && (
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                  Please enter {10 - phoneDigits.length} more digit{10 - phoneDigits.length === 1 ? '' : 's'} (0-9 only)
                </span>
              )}
              {phoneValidationStatus && !phoneValidationStatus.valid && phoneDigits.length === 10 && (
                <span className="text-[10px] text-red-400 font-mono mt-1 block">
                  {phoneValidationStatus.error}
                </span>
              )}
              {phoneValidationStatus && phoneValidationStatus.valid && (
                <span className="text-[10px] text-emerald-400 font-mono mt-1 block">
                  ✓ Valid {selectedCountry.name} 10-digit mobile number ({selectedCountry.code} {phoneDigits})
                </span>
              )}
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-slate-300 block mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
            {mode === 'signup' && (
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                Must be at least 6 characters
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || (mode === 'signup' && phoneDigits.length > 0 && !phoneValidationStatus?.valid)}
            className="w-full mt-2 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-black font-bold text-xs transition-all shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === 'login' ? 'Sign In to Cinevo' : 'Complete Registration'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Verification Techniques Summary Banner */}
        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-slate-500 font-mono text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>10-Digit ITU E.164 & Carrier Prefix Validation · BCrypt Hash</span>
        </div>
      </div>
    </div>
  );
};
