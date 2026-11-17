package com.moviebooking.repository;

import com.moviebooking.model.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ShowRepository extends JpaRepository<Show, Integer> {

    List<Show> findByMovieMovieIdAndScreenTheatreCityCityId(Integer movieId, Integer cityId);

    List<Show> findByMovieMovieId(Integer movieId);

    List<Show> findByScreenScreenId(Integer screenId);

    /**
     * Find upcoming shows for a given movie in a given city (start_time after now).
     */
    @Query("SELECT s FROM Show s WHERE s.movie.movieId = :movieId " +
           "AND s.screen.theatre.city.cityId = :cityId " +
           "AND s.startTime > CURRENT_TIMESTAMP " +
           "ORDER BY s.startTime ASC")
    List<Show> findUpcomingShowsByMovieAndCity(@Param("movieId") Integer movieId,
                                               @Param("cityId") Integer cityId);
}
