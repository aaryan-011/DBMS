package com.moviebooking.service;

import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.Theatre;
import com.moviebooking.repository.TheatreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service for theatre-related operations.
 */
@Service
@RequiredArgsConstructor
public class TheatreService {

    private final TheatreRepository theatreRepository;

    /**
     * Get all theatres in a specific city.
     *
     * @param cityId the city ID to filter by
     * @return list of Theatre entities
     */
    public List<Theatre> getTheatresByCity(Integer cityId) {
        return theatreRepository.findByCityCityId(cityId);
    }

    /**
     * Get a theatre by its ID.
     *
     * @param id the theatre ID
     * @return the Theatre entity
     * @throws ResourceNotFoundException if theatre not found
     */
    public Theatre getTheatreById(Integer id) {
        return theatreRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theatre", "theatreId", id));
    }
}
