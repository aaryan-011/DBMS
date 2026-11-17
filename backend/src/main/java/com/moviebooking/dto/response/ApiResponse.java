package com.moviebooking.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ApiResponse {

    private boolean success;
    private String message;
    private Object data;

    /**
     * Convenience constructor for responses without data (e.g., errors, confirmations).
     */
    public ApiResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }
}
