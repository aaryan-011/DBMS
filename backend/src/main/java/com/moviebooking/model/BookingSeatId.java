package com.moviebooking.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * Composite primary key for the booking_seats junction table.
 * Consists of booking_id and show_seat_id.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingSeatId implements Serializable {

    private static final long serialVersionUID = 1L;

    private Integer booking;
    private Integer showSeat;
}
