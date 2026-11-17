package com.moviebooking.repository;

import com.moviebooking.model.BookingSeat;
import com.moviebooking.model.BookingSeatId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingSeatRepository extends JpaRepository<BookingSeat, BookingSeatId> {

    List<BookingSeat> findByBookingBookingId(Integer bookingId);
}
