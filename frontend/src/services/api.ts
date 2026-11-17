const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Common fetch helper that handles JWT Authorization headers and JSON wrapping.
 */
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('cinevo_jwt_token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await response.json();
  if (!response.ok || !json.success) {
    throw new Error(json.message || `API request failed with status ${response.status}`);
  }

  return json.data as T;
}

// -------------------------------------------------------------
// Authentication Endpoints
// -------------------------------------------------------------
export interface AuthResponse {
  token: string;
  type: string;
  userId: number;
  name: string;
  email: string;
}

export async function loginUser(email: string, password: string):Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  if (data.token) {
    localStorage.setItem('cinevo_jwt_token', data.token);
    localStorage.setItem('cinevo_user_id', String(data.userId));
  }
  return data;
}

export async function registerUser(name: string, email: string, phone: string, password: string): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, phone, password }),
  });
  if (data.token) {
    localStorage.setItem('cinevo_jwt_token', data.token);
    localStorage.setItem('cinevo_user_id', String(data.userId));
  }
  return data;
}

// -------------------------------------------------------------
// Cities & Theatres Endpoints
// -------------------------------------------------------------
export interface CityDto {
  cityId: number;
  name: string;
  state: string;
}

export interface TheatreDto {
  theatreId: number;
  name: string;
  address: string;
  city: CityDto;
}

export async function fetchCities(): Promise<CityDto[]> {
  return apiRequest<CityDto[]>('/cities');
}

export async function fetchTheatresByCity(cityId: number): Promise<TheatreDto[]> {
  return apiRequest<TheatreDto[]>(`/theatres/city/${cityId}`);
}

// -------------------------------------------------------------
// Movies Endpoints
// -------------------------------------------------------------
export interface MovieDto {
  movieId: number;
  title: string;
  description: string;
  durationMin: number;
  language: string;
  certificate: string;
  releaseDate: string;
  posterUrl: string;
  genres: string[];
}

export async function fetchMovies(search?: string, language?: string): Promise<MovieDto[]> {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (language) params.append('language', language);
  const query = params.toString() ? `?${params.toString()}` : '';
  return apiRequest<MovieDto[]>(`/movies${query}`);
}

export async function fetchMovieById(id: number): Promise<MovieDto> {
  return apiRequest<MovieDto>(`/movies/${id}`);
}

// -------------------------------------------------------------
// Shows & Seats Endpoints
// -------------------------------------------------------------
export interface ShowDto {
  showId: number;
  movieId: number;
  movieTitle: string;
  screenId: number;
  screenName: string;
  theatreId: number;
  theatreName: string;
  startTime: string;
  endTime: string;
  basePrice: number;
  availableSeats: number;
}

export interface SeatDto {
  showSeatId: number;
  seatId: number;
  rowLabel: string;
  seatNumber: number;
  seatType: 'regular' | 'premium' | 'recliner';
  status: 'available' | 'locked' | 'booked';
  price: number;
}

export async function fetchShowsForMovieAndCity(movieId: number, cityId: number): Promise<ShowDto[]> {
  return apiRequest<ShowDto[]>(`/shows/movie/${movieId}/city/${cityId}`);
}

export async function fetchShowSeats(showId: number): Promise<SeatDto[]> {
  return apiRequest<SeatDto[]>(`/shows/${showId}/seats`);
}

// -------------------------------------------------------------
// Bookings Endpoints
// -------------------------------------------------------------
export interface BookingResponseDto {
  bookingId: number;
  userId: number;
  showId: number;
  movieTitle: string;
  theatreName: string;
  screenName: string;
  startTime: string;
  seats: string[];
  showSeatIds: number[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

export async function createBooking(showId: number, showSeatIds: number[]): Promise<BookingResponseDto> {
  return apiRequest<BookingResponseDto>('/bookings', {
    method: 'POST',
    body: JSON.stringify({ showId, showSeatIds }),
  });
}

export async function fetchMyBookings(): Promise<BookingResponseDto[]> {
  return apiRequest<BookingResponseDto[]>('/bookings/my');
}

export async function cancelBooking(bookingId: number): Promise<void> {
  await apiRequest<void>(`/bookings/${bookingId}/cancel`, {
    method: 'PUT',
  });
}

// -------------------------------------------------------------
// Payments Endpoints
// -------------------------------------------------------------
export interface PaymentResponseDto {
  paymentId: number;
  bookingId: number;
  method: string;
  amount: number;
  status: string;
  transactionRef: string;
  paidAt: string;
}

export async function processPayment(bookingId: number, method: 'upi' | 'card' | 'netbanking' | 'wallet'): Promise<PaymentResponseDto> {
  return apiRequest<PaymentResponseDto>('/payments', {
    method: 'POST',
    body: JSON.stringify({ bookingId, method }),
  });
}
