package com.moviebooking.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MovieResponse {

    private Integer movieId;
    private String title;
    private String description;
    private Integer durationMin;
    private String language;
    private String certificate;
    private LocalDate releaseDate;
    private String posterUrl;
    private List<String> genres;
}
