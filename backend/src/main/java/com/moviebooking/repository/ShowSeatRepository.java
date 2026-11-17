package com.moviebooking.repository;

import com.moviebooking.model.ShowSeat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ShowSeatRepository extends JpaRepository<ShowSeat, Integer> {

    List<ShowSeat> findByShowShowId(Integer showId);

    List<ShowSeat> findByShowShowIdAndStatus(Integer showId, ShowSeat.Status status);

    long countByShowShowIdAndStatus(Integer showId, ShowSeat.Status status);

    /**
     * Release expired locked seats back to 'available' status.
     * Targets seats with status='locked' whose locked_until timestamp has passed.
     *
     * @return the number of seats released
     */
    @Modifying
    @Query("UPDATE ShowSeat ss SET ss.status = 'available', ss.lockedUntil = NULL " +
           "WHERE ss.status = 'locked' AND ss.lockedUntil < CURRENT_TIMESTAMP")
    int releaseExpiredLockedSeats();
}
