package com.moviebooking.service;

import com.moviebooking.dto.request.PaymentRequest;
import com.moviebooking.dto.response.PaymentResponse;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.*;
import com.moviebooking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Service for payment processing — handles payment creation, booking confirmation,
 * and seat status updates within a single transaction.
 */
@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final ShowSeatRepository showSeatRepository;
    private final BookingSeatRepository bookingSeatRepository;

    /**
     * Process a payment for a pending booking.
     * Within a single transaction:
     * 1. Validates booking ownership and status
     * 2. Creates a Payment record with status='success'
     * 3. Updates Booking status to 'confirmed'
     * 4. Updates all ShowSeats to status='booked'
     *
     * @param userId  the authenticated user's ID
     * @param request the payment request containing booking ID and method
     * @return PaymentResponse with payment details
     */
    @Transactional
    public PaymentResponse processPayment(Integer userId, PaymentRequest request) {
        // Validate booking exists
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "bookingId", request.getBookingId()));

        // Validate booking belongs to the user
        if (!booking.getUser().getUserId().equals(userId)) {
            throw new BadRequestException("You are not authorized to pay for this booking");
        }

        // Validate booking is still pending
        if (booking.getStatus() != Booking.Status.pending) {
            throw new BadRequestException("Booking is not in pending status. Current status: " + booking.getStatus());
        }

        // Create payment record
        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setMethod(Payment.Method.valueOf(request.getMethod().toLowerCase()));
        payment.setAmount(booking.getTotalAmount());
        payment.setStatus(Payment.Status.success);
        payment.setTransactionRef(UUID.randomUUID().toString());
        payment.setPaidAt(LocalDateTime.now());

        Payment savedPayment = paymentRepository.save(payment);

        // Update booking status to confirmed
        booking.setStatus(Booking.Status.confirmed);
        bookingRepository.save(booking);

        // Update all associated show seats to booked
        List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingBookingId(booking.getBookingId());
        for (BookingSeat bookingSeat : bookingSeats) {
            ShowSeat showSeat = bookingSeat.getShowSeat();
            showSeat.setStatus(ShowSeat.Status.booked);
            showSeat.setLockedUntil(null);
            showSeatRepository.save(showSeat);
        }

        return PaymentResponse.builder()
                .paymentId(savedPayment.getPaymentId())
                .bookingId(booking.getBookingId())
                .method(savedPayment.getMethod().name())
                .amount(savedPayment.getAmount())
                .status(savedPayment.getStatus().name())
                .transactionRef(savedPayment.getTransactionRef())
                .paidAt(savedPayment.getPaidAt())
                .build();
    }

    /**
     * Get all payments for a specific booking.
     *
     * @param bookingId the booking ID
     * @return list of Payment entities
     */
    public List<Payment> getPaymentsByBooking(Integer bookingId) {
        // Verify booking exists
        if (!bookingRepository.existsById(bookingId)) {
            throw new ResourceNotFoundException("Booking", "bookingId", bookingId);
        }
        return paymentRepository.findByBookingBookingId(bookingId);
    }
}
