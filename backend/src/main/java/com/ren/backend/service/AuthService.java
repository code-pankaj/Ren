package com.ren.backend.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ren.backend.dto.AuthResponse;
import com.ren.backend.dto.LoginRequest;
import com.ren.backend.dto.RegisterRequest;
import com.ren.backend.exception.AppException;
import com.ren.backend.model.User;
import com.ren.backend.repository.UserRepository;
import com.ren.backend.security.JwtProvider;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;

    public AuthResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail())) {
            throw new AppException("Email already registered", 409);
        }

        User user = User.builder()
            .email(req.getEmail())
            .displayName(req.getDisplayName())
            .passwordHash(passwordEncoder.encode(req.getPassword()))
            .build();

        user = userRepo.save(user);
        String token = jwtProvider.generateToken(user.getId(), user.getEmail());

        return AuthResponse.builder()
            .token(token)
            .userId(user.getId())
            .email(user.getEmail())
            .displayName(user.getDisplayName())
            .build();
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepo.findByEmail(req.getEmail())
            .orElseThrow(() -> new AppException("Invalid credentials", 401));

        if (!passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new AppException("Invalid credentials", 401);
        }

        String token = jwtProvider.generateToken(user.getId(), user.getEmail());

        return AuthResponse.builder()
            .token(token)
            .userId(user.getId())
            .email(user.getEmail())
            .displayName(user.getDisplayName())
            .build();
    }

    public User getUserById(String userId) {
        return userRepo.findById(userId)
            .orElseThrow(() -> new AppException("User not found", 404));
    }
}
