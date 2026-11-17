package com.moviebooking.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BookingResponse {

    private Integer bookingId;
    private Integer userId;
    private Integer showId;
    private String movieTitle;
    private String theatreName;
    private String screenName;
    private LocalDateTime startTime;
    private List<String> seats;
    private List<Integer> showSeatIds;
    private BigDecimal totalAmount;
    private String status;
    private LocalDateTime createdAt;
}
