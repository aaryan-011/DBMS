package com.moviebooking.service;

import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.City;
import com.moviebooking.repository.CityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service for city-related operations.
 */
@Service
@RequiredArgsConstructor
public class CityService {

    private final CityRepository cityRepository;

    /**
     * Get all cities ordered by name.
     *
     * @return list of City entities
     */
    public List<City> getAllCities() {
        return cityRepository.findAllByOrderByNameAsc();
    }

    /**
     * Get a city by its ID.
     *
     * @param id the city ID
     * @return the City entity
     * @throws ResourceNotFoundException if city not found
     */
    public City getCityById(Integer id) {
        return cityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("City", "cityId", id));
    }
}
