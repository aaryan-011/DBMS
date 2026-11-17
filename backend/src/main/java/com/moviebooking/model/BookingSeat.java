package com.moviebooking.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Junction entity for the booking_seats table.
 * Uses a composite primary key of (booking_id, show_seat_id).
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "booking_seats")
@IdClass(BookingSeatId.class)
public class BookingSeat {

    @Id
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @Id
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "show_seat_id", nullable = false)
    private ShowSeat showSeat;
}
