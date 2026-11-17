package com.moviebooking.controller;

import com.moviebooking.dto.request.BookingRequest;
import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.dto.response.BookingResponse;
import com.moviebooking.model.User;
import com.moviebooking.repository.UserRepository;
import com.moviebooking.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final UserRepository userRepository;

    /**
     * POST /api/bookings — Create a new booking (authenticated).
     */
    @PostMapping
    public ResponseEntity<ApiResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        Integer userId = getCurrentUserId();
        BookingResponse booking = bookingService.createBooking(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse(true, "Booking created successfully", booking));
    }

    /**
     * GET /api/bookings/my — Get current user's bookings.
     */
    @GetMapping("/my")
    public ResponseEntity<ApiResponse> getMyBookings() {
        Integer userId = getCurrentUserId();
        List<BookingResponse> bookings = bookingService.getUserBookings(userId);
        return ResponseEntity.ok(new ApiResponse(true, "Bookings retrieved", bookings));
    }

    /**
     * GET /api/bookings/{id} — Get a specific booking by ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getBookingById(@PathVariable Integer id) {
        BookingResponse booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(new ApiResponse(true, "Booking retrieved", booking));
    }

    /**
     * PUT /api/bookings/{id}/cancel — Cancel a booking.
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse> cancelBooking(@PathVariable Integer id) {
        Integer userId = getCurrentUserId();
        bookingService.cancelBooking(id, userId);
        return ResponseEntity.ok(new ApiResponse(true, "Booking cancelled successfully"));
    }

    /**
     * Extract the current authenticated user's ID from the SecurityContext.
     */
    private Integer getCurrentUserId() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));
        return user.getUserId();
    }
}
