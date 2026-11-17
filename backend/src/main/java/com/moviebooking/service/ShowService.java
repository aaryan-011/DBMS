package com.moviebooking.service;

import com.moviebooking.dto.response.SeatResponse;
import com.moviebooking.dto.response.ShowResponse;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.Show;
import com.moviebooking.model.ShowSeat;
import com.moviebooking.repository.ShowRepository;
import com.moviebooking.repository.ShowSeatRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for show-related operations — listing shows, retrieving seat maps.
 */
@Service
@RequiredArgsConstructor
public class ShowService {

    private final ShowRepository showRepository;
    private final ShowSeatRepository showSeatRepository;

    /**
     * Get all shows for a movie in a specific city.
     * Each ShowResponse includes available seat count.
     *
     * @param movieId the movie ID
     * @param cityId  the city ID
     * @return list of ShowResponse DTOs
     */
    public List<ShowResponse> getShowsByMovieAndCity(Integer movieId, Integer cityId) {
        List<Show> shows = showRepository.findByMovieMovieIdAndScreenTheatreCityCityId(movieId, cityId);

        return shows.stream().map(show -> {
            long availableSeats = showSeatRepository.countByShowShowIdAndStatus(
                    show.getShowId(), ShowSeat.Status.available);

            return ShowResponse.builder()
                    .showId(show.getShowId())
                    .movieId(show.getMovie().getMovieId())
                    .movieTitle(show.getMovie().getTitle())
                    .screenId(show.getScreen().getScreenId())
                    .screenName(show.getScreen().getName())
                    .theatreId(show.getScreen().getTheatre().getTheatreId())
                    .theatreName(show.getScreen().getTheatre().getName())
                    .startTime(show.getStartTime())
                    .endTime(show.getEndTime())
                    .basePrice(show.getBasePrice())
                    .availableSeats((int) availableSeats)
                    .build();
        }).collect(Collectors.toList());
    }

    /**
     * Get a show by its ID.
     *
     * @param showId the show ID
     * @return the Show entity
     * @throws ResourceNotFoundException if show not found
     */
    public Show getShowById(Integer showId) {
        return showRepository.findById(showId)
                .orElseThrow(() -> new ResourceNotFoundException("Show", "showId", showId));
    }

    /**
     * Get all seats for a show with their availability status and price.
     *
     * @param showId the show ID
     * @return list of SeatResponse DTOs
     */
    public List<SeatResponse> getShowSeats(Integer showId) {
        // Verify show exists
        if (!showRepository.existsById(showId)) {
            throw new ResourceNotFoundException("Show", "showId", showId);
        }

        List<ShowSeat> showSeats = showSeatRepository.findByShowShowId(showId);

        return showSeats.stream().map(showSeat -> SeatResponse.builder()
                .showSeatId(showSeat.getShowSeatId())
                .seatId(showSeat.getSeat().getSeatId())
                .rowLabel(showSeat.getSeat().getRowLabel())
                .seatNumber(showSeat.getSeat().getSeatNumber())
                .seatType(showSeat.getSeat().getSeatType().name())
                .status(showSeat.getStatus().name())
                .price(showSeat.getPrice())
                .build()
        ).collect(Collectors.toList());
    }
}
