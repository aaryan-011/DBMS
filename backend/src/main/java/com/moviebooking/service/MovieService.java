package com.moviebooking.service;

import com.moviebooking.dto.response.MovieResponse;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.Movie;
import com.moviebooking.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for movie-related operations — listing, searching, and retrieval.
 */
@Service
@RequiredArgsConstructor
public class MovieService {

    private final MovieRepository movieRepository;

    /**
     * Get all movies with their genre names.
     *
     * @return list of MovieResponse DTOs
     */
    public List<MovieResponse> getAllMovies() {
        return movieRepository.findAll()
                .stream()
                .map(this::mapToMovieResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a single movie by ID.
     *
     * @param id the movie ID
     * @return MovieResponse DTO
     * @throws ResourceNotFoundException if movie not found
     */
    public MovieResponse getMovieById(Integer id) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie", "movieId", id));
        return mapToMovieResponse(movie);
    }

    /**
     * Search movies by title (case-insensitive partial match).
     *
     * @param query the search query
     * @return list of matching MovieResponse DTOs
     */
    public List<MovieResponse> searchMovies(String query) {
        return movieRepository.findByTitleContainingIgnoreCase(query)
                .stream()
                .map(this::mapToMovieResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get movies filtered by language.
     *
     * @param language the language to filter by
     * @return list of MovieResponse DTOs
     */
    public List<MovieResponse> getMoviesByLanguage(String language) {
        return movieRepository.findByLanguageIgnoreCase(language)
                .stream()
                .map(this::mapToMovieResponse)
                .collect(Collectors.toList());
    }

    /**
     * Map a Movie entity to a MovieResponse DTO, including genre names.
     */
    private MovieResponse mapToMovieResponse(Movie movie) {
        List<String> genreNames = movie.getGenres()
                .stream()
                .map(genre -> genre.getName())
                .collect(Collectors.toList());

        return MovieResponse.builder()
                .movieId(movie.getMovieId())
                .title(movie.getTitle())
                .description(movie.getDescription())
                .durationMin(movie.getDurationMin())
                .language(movie.getLanguage())
                .certificate(movie.getCertificate())
                .releaseDate(movie.getReleaseDate())
                .posterUrl(movie.getPosterUrl())
                .genres(genreNames)
                .build();
    }
}
