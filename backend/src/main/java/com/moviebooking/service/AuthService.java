package com.moviebooking.service;

import com.moviebooking.dto.request.LoginRequest;
import com.moviebooking.dto.request.RegisterRequest;
import com.moviebooking.dto.response.AuthResponse;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.model.User;
import com.moviebooking.repository.UserRepository;
import com.moviebooking.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Service handling user registration and login with JWT-based authentication.
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    /**
     * Register a new user.
     *
     * @param request the registration details
     * @return AuthResponse containing JWT token and user info
     */
    public AuthResponse register(RegisterRequest request) {
        // Normalize and validate phone number
        String rawPhone = request.getPhone() != null ? request.getPhone().trim() : "";
        // Extract only digits
        String digitsOnly = rawPhone.replaceAll("[^0-9]", "");
        
        // Strict verification: 10 digits mobile number (or 10 digits + country code up to 14 digits)
        if (!rawPhone.matches("^(\\+\\d{1,4}[-\\s]?)?[0-9]{10}$")) {
            throw new BadRequestException("Phone number must contain exactly 10 digits (digits 0-9 only), optionally preceded by a valid country code (e.g. +91 9876543210)");
        }

        // Additional technique: Reject repetitive dummy numbers (e.g., 0000000000, 1111111111)
        String localTenDigits = digitsOnly.length() >= 10 ? digitsOnly.substring(digitsOnly.length() - 10) : digitsOnly;
        if (localTenDigits.matches("^(\\d)\\1{9}$")) {
            throw new BadRequestException("Invalid mobile number: Repetitive sequence numbers (e.g. 0000000000, 9999999999) are not permitted");
        }

        // Additional technique: Check if starts with a valid mobile operator range (e.g. in India standard mobile starts 6, 7, 8, or 9)
        if (rawPhone.startsWith("+91") || (!rawPhone.startsWith("+") && localTenDigits.length() == 10)) {
            char firstDigit = localTenDigits.charAt(0);
            if (firstDigit < '6') {
                throw new BadRequestException("Invalid mobile number: Indian 10-digit mobile numbers must start with 6, 7, 8, or 9");
            }
        }

        // Check if email is already taken
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already registered");
        }

        // Check if phone is already taken (check by normalized phone)
        if (userRepository.existsByPhone(rawPhone)) {
            throw new BadRequestException("Phone number is already registered");
        }

        // Create new user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(rawPhone);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);

        // Generate JWT token
        String token = jwtTokenProvider.generateToken(savedUser.getUserId(), savedUser.getEmail());

        return AuthResponse.builder()
                .token(token)
                .userId(savedUser.getUserId())
                .name(savedUser.getName())
                .email(savedUser.getEmail())
                .build();
    }

    /**
     * Authenticate user and return JWT token.
     *
     * @param request the login credentials
     * @return AuthResponse containing JWT token and user info
     */
    public AuthResponse login(LoginRequest request) {
        // Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        // Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadRequestException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtTokenProvider.generateToken(user.getUserId(), user.getEmail());

        return AuthResponse.builder()
                .token(token)
                .userId(user.getUserId())
                .name(user.getName())
                .email(user.getEmail())
                .build();
    }
}
