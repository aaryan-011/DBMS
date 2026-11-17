package com.moviebooking.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SeatResponse {

    private Integer showSeatId;
    private Integer seatId;
    private String rowLabel;
    private Integer seatNumber;
    private String seatType;
    private String status;
    private BigDecimal price;
}
