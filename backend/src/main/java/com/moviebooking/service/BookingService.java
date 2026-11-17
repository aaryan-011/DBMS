package com.moviebooking.service;

import com.moviebooking.dto.request.BookingRequest;
import com.moviebooking.dto.response.BookingResponse;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.*;
import com.moviebooking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for booking operations — creating, retrieving, and cancelling bookings.
 * Uses @Transactional to ensure atomicity when locking seats and creating bookings.
 */
@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final ShowSeatRepository showSeatRepository;
    private final ShowRepository showRepository;
    private final UserRepository userRepository;

    /**
     * Create a new booking by locking seats and creating booking records.
     *
     * @param userId  the authenticated user's ID
     * @param request the booking request with show ID and seat IDs
     * @return BookingResponse with booking details
     */
    @Transactional
    public BookingResponse createBooking(Integer userId, BookingRequest request) {
        // Validate user exists
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "userId", userId));

        // Validate show exists
        Show show = showRepository.findById(request.getShowId())
                .orElseThrow(() -> new ResourceNotFoundException("Show", "showId", request.getShowId()));

        // Fetch requested show seats
        List<ShowSeat> showSeats = showSeatRepository.findAllById(request.getShowSeatIds());

        if (showSeats.size() != request.getShowSeatIds().size()) {
            throw new BadRequestException("One or more selected seats do not exist");
        }

        // Verify all seats belong to the requested show
        for (ShowSeat showSeat : showSeats) {
            if (!showSeat.getShow().getShowId().equals(request.getShowId())) {
                throw new BadRequestException("Seat does not belong to the selected show");
            }
        }

        // Check all seats are available
        for (ShowSeat showSeat : showSeats) {
            if (showSeat.getStatus() != ShowSeat.Status.available) {
                throw new BadRequestException(
                        "Seat " + showSeat.getSeat().getRowLabel() + showSeat.getSeat().getSeatNumber()
                                + " is not available");
            }
        }

        // Lock seats (status='locked', locked_until = now + 10 minutes)
        LocalDateTime lockedUntil = LocalDateTime.now().plusMinutes(10);
        for (ShowSeat showSeat : showSeats) {
            showSeat.setStatus(ShowSeat.Status.locked);
            showSeat.setLockedUntil(lockedUntil);
        }
        showSeatRepository.saveAll(showSeats);

        // Calculate total amount from seat prices
        BigDecimal totalAmount = showSeats.stream()
                .map(ShowSeat::getPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Create booking
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setShow(show);
        booking.setTotalAmount(totalAmount);
        booking.setStatus(Booking.Status.pending);
        Booking savedBooking = bookingRepository.save(booking);

        // Create booking_seats records
        List<BookingSeat> bookingSeats = new ArrayList<>();
        for (ShowSeat showSeat : showSeats) {
            BookingSeat bookingSeat = new BookingSeat();
            bookingSeat.setBooking(savedBooking);
            bookingSeat.setShowSeat(showSeat);
            bookingSeats.add(bookingSeat);
        }
        bookingSeatRepository.saveAll(bookingSeats);

        return mapToBookingResponse(savedBooking, showSeats);
    }

    /**
     * Get all bookings for a user.
     *
     * @param userId the user's ID
     * @return list of BookingResponse DTOs
     */
    public List<BookingResponse> getUserBookings(Integer userId) {
        List<Booking> bookings = bookingRepository.findByUserUserIdOrderByCreatedAtDesc(userId);

        return bookings.stream().map(booking -> {
            List<ShowSeat> showSeats = bookingSeatRepository.findByBookingBookingId(booking.getBookingId())
                    .stream()
                    .map(BookingSeat::getShowSeat)
                    .collect(Collectors.toList());
            return mapToBookingResponse(booking, showSeats);
        }).collect(Collectors.toList());
    }

    /**
     * Get a specific booking by ID.
     *
     * @param bookingId the booking ID
     * @return BookingResponse DTO
     * @throws ResourceNotFoundException if booking not found
     */
    public BookingResponse getBookingById(Integer bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "bookingId", bookingId));

        List<ShowSeat> showSeats = bookingSeatRepository.findByBookingBookingId(bookingId)
                .stream()
                .map(BookingSeat::getShowSeat)
                .collect(Collectors.toList());

        return mapToBookingResponse(booking, showSeats);
    }

    /**
     * Cancel a booking and release the locked/booked seats back to available.
     *
     * @param bookingId the booking ID
     * @param userId    the authenticated user's ID (for ownership verification)
     */
    @Transactional
    public void cancelBooking(Integer bookingId, Integer userId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "bookingId", bookingId));

        // Verify booking belongs to the user
        if (!booking.getUser().getUserId().equals(userId)) {
            throw new BadRequestException("You are not authorized to cancel this booking");
        }

        if (booking.getStatus() == Booking.Status.cancelled) {
            throw new BadRequestException("Booking is already cancelled");
        }

        // Set booking status to cancelled
        booking.setStatus(Booking.Status.cancelled);
        bookingRepository.save(booking);

        // Release all associated show seats back to available
        List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingBookingId(bookingId);
        for (BookingSeat bookingSeat : bookingSeats) {
            ShowSeat showSeat = bookingSeat.getShowSeat();
            showSeat.setStatus(ShowSeat.Status.available);
            showSeat.setLockedUntil(null);
            showSeatRepository.save(showSeat);
        }
    }

    /**
     * Map a Booking entity and its associated ShowSeats to a BookingResponse DTO.
     */
    private BookingResponse mapToBookingResponse(Booking booking, List<ShowSeat> showSeats) {
        List<String> seatLabels = showSeats.stream()
                .map(ss -> ss.getSeat().getRowLabel() + ss.getSeat().getSeatNumber())
                .collect(Collectors.toList());

        List<Integer> showSeatIds = showSeats.stream()
                .map(ShowSeat::getShowSeatId)
                .collect(Collectors.toList());

        return BookingResponse.builder()
                .bookingId(booking.getBookingId())
                .userId(booking.getUser().getUserId())
                .showId(booking.getShow().getShowId())
                .movieTitle(booking.getShow().getMovie().getTitle())
                .theatreName(booking.getShow().getScreen().getTheatre().getName())
                .screenName(booking.getShow().getScreen().getName())
                .startTime(booking.getShow().getStartTime())
                .seats(seatLabels)
                .showSeatIds(showSeatIds)
                .totalAmount(booking.getTotalAmount())
                .status(booking.getStatus().name())
                .createdAt(booking.getCreatedAt())
                .build();
    }
}
