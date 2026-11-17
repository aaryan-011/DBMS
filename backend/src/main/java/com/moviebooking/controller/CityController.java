package com.moviebooking.controller;

import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.model.City;
import com.moviebooking.service.CityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cities")
@RequiredArgsConstructor
public class CityController {

    private final CityService cityService;

    /**
     * GET /api/cities — List all cities.
     */
    @GetMapping
    public ResponseEntity<ApiResponse> getAllCities() {
        List<City> cities = cityService.getAllCities();
        return ResponseEntity.ok(new ApiResponse(true, "Cities retrieved", cities));
    }
}
