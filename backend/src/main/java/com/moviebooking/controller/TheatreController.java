package com.moviebooking.controller;

import com.moviebooking.dto.response.ApiResponse;
import com.moviebooking.model.Theatre;
import com.moviebooking.service.TheatreService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theatres")
@RequiredArgsConstructor
public class TheatreController {

    private final TheatreService theatreService;

    /**
     * GET /api/theatres/city/{cityId} — List theatres in a city.
     */
    @GetMapping("/city/{cityId}")
    public ResponseEntity<ApiResponse> getTheatresByCity(@PathVariable Integer cityId) {
        List<Theatre> theatres = theatreService.getTheatresByCity(cityId);
        return ResponseEntity.ok(new ApiResponse(true, "Theatres retrieved", theatres));
    }
}
