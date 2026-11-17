export interface CountryCode {
  code: string;       // dial code, e.g. "+91"
  iso: string;        // ISO 2-letter, e.g. "IN"
  name: string;       // Country name, e.g. "India"
  flag: string;       // Emoji flag, e.g. "🇮🇳"
  format: string;     // Placeholder format, e.g. "98765 43210"
  leadingRange?: RegExp; // Optional regional mobile prefix rule
}

export const COUNTRY_CODES: CountryCode[] = [
  { code: '+91', iso: 'IN', name: 'India', flag: '🇮🇳', format: '98765 43210', leadingRange: /^[6-9]/ },
  { code: '+1',  iso: 'US', name: 'United States / Canada', flag: '🇺🇸', format: '555 123 4567', leadingRange: /^[2-9]/ },
  { code: '+44', iso: 'GB', name: 'United Kingdom', flag: '🇬🇧', format: '7123 456789', leadingRange: /^7/ },
  { code: '+971', iso: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', format: '50 123 4567', leadingRange: /^5/ },
  { code: '+65', iso: 'SG', name: 'Singapore', flag: '🇸🇬', format: '8123 4567', leadingRange: /^[89]/ },
  { code: '+61', iso: 'AU', name: 'Australia', flag: '🇦🇺', format: '412 345 678', leadingRange: /^4/ },
  { code: '+81', iso: 'JP', name: 'Japan', flag: '🇯🇵', format: '90 1234 5678', leadingRange: /^[789]0/ },
  { code: '+49', iso: 'DE', name: 'Germany', flag: '🇩🇪', format: '151 2345678', leadingRange: /^1/ },
  { code: '+33', iso: 'FR', name: 'France', flag: '🇫🇷', format: '6 12 34 56 78', leadingRange: /^[67]/ },
  { code: '+86', iso: 'CN', name: 'China', flag: '🇨🇳', format: '138 0000 0000', leadingRange: /^1/ },
  { code: '+966', iso: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', format: '50 123 4567', leadingRange: /^5/ },
  { code: '+7',  iso: 'RU', name: 'Russia', flag: '🇷🇺', format: '912 345 6789', leadingRange: /^9/ },
];
