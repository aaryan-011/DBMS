package com.moviebooking.controller;

import com.moviebooking.dto.request.PaymentRequest;
import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.dto.response.PaymentResponse;
import com.moviebooking.model.Payment;
import com.moviebooking.model.User;
import com.moviebooking.repository.UserRepository;
import com.moviebooking.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;
    private final UserRepository userRepository;

    /**
     * POST /api/payments — Process a payment for a booking.
     */
    @PostMapping
    public ResponseEntity<ApiResponse> processPayment(@Valid @RequestBody PaymentRequest request) {
        Integer userId = getCurrentUserId();
        PaymentResponse payment = paymentService.processPayment(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse(true, "Payment processed successfully", payment));
    }

    /**
     * GET /api/payments/booking/{bookingId} — Get payments for a booking.
     */
    @GetMapping("/booking/{bookingId}")
    public ResponseEntity<ApiResponse> getPaymentsByBooking(@PathVariable Integer bookingId) {
        List<Payment> payments = paymentService.getPaymentsByBooking(bookingId);
        return ResponseEntity.ok(new ApiResponse(true, "Payments retrieved", payments));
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
