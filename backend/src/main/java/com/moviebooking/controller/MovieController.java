package com.moviebooking.controller;

import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.dto.response.MovieResponse;
import com.moviebooking.service.MovieService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;

    /**
     * GET /api/movies — List all movies, optionally filtered by search query or language.
     */
    @GetMapping
    public ResponseEntity<ApiResponse> getAllMovies(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String language) {

        List<MovieResponse> movies;
        if (search != null && !search.isBlank()) {
            movies = movieService.searchMovies(search);
        } else if (language != null && !language.isBlank()) {
            movies = movieService.getMoviesByLanguage(language);
        } else {
            movies = movieService.getAllMovies();
        }

        return ResponseEntity.ok(new ApiResponse(true, "Movies retrieved", movies));
    }

    /**
     * GET /api/movies/{id} — Get a single movie by ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getMovieById(@PathVariable Integer id) {
        MovieResponse movie = movieService.getMovieById(id);
        return ResponseEntity.ok(new ApiResponse(true, "Movie retrieved", movie));
    }
}
