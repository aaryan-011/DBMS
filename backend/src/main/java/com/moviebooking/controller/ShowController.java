package com.moviebooking.controller;

import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.dto.response.SeatResponse;
import com.moviebooking.dto.response.ShowResponse;
import com.moviebooking.service.ShowService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@RequiredArgsConstructor
public class ShowController {

    private final ShowService showService;

    /**
     * GET /api/shows/movie/{movieId}/city/{cityId} — Shows for a movie in a city.
     */
    @GetMapping("/movie/{movieId}/city/{cityId}")
    public ResponseEntity<ApiResponse> getShowsByMovieAndCity(
            @PathVariable Integer movieId,
            @PathVariable Integer cityId) {
        List<ShowResponse> shows = showService.getShowsByMovieAndCity(movieId, cityId);
        return ResponseEntity.ok(new ApiResponse(true, "Shows retrieved", shows));
    }

    /**
     * GET /api/shows/{showId}/seats — All seats for a show with availability.
     */
    @GetMapping("/{showId}/seats")
    public ResponseEntity<ApiResponse> getShowSeats(@PathVariable Integer showId) {
        List<SeatResponse> seats = showService.getShowSeats(showId);
        return ResponseEntity.ok(new ApiResponse(true, "Seats retrieved", seats));
    }
}
