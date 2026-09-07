package com.example.auth_api.service;

import com.example.auth_api.dto.ApiResponse;
import com.example.auth_api.dto.LoginRequest;
import com.example.auth_api.dto.LoginResponse;
import com.example.auth_api.dto.RegisterRequest;
import com.example.auth_api.entity.User;
import com.example.auth_api.exception.DuplicateEmailException;
import com.example.auth_api.exception.EmailNotVerifiedException;
import com.example.auth_api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final EmailService emailService;
    private final SecureRandom secureRandom = new SecureRandom();

    @Value("${app.verification-token-expiry:1800000}")
    private long verificationTokenExpiryMillis;

    @Value("${app.reset-token-expiry:1800000}")
    private long resetTokenExpiryMillis;

    public AuthService(
            UserRepository userRepository,
            JwtService jwtService,
            EmailService emailService
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.emailService = emailService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public User register(RegisterRequest request) {

        // Check if email already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new DuplicateEmailException("Email already registered");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail().toLowerCase().trim());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmailVerified(false);

        // Generate verification token
        String token = generateSecureToken();
        user.setVerificationToken(token);
        user.setVerificationTokenExpiry(
                LocalDateTime.now().plusNanos(verificationTokenExpiryMillis * 1_000_000L)
        );

        User savedUser = userRepository.save(user);

        // Send verification email (fire-and-forget, does not fail registration)
        try {
            emailService.sendVerificationEmail(savedUser.getEmail(), savedUser.getName(), token);
        } catch (RuntimeException ex) {
            // Email failure should not block user creation; they can resend later
        }

        return savedUser;
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail().toLowerCase().trim())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid email or password");
        }

        // Block login for unverified emails
        if (!user.isEmailVerified()) {
            throw new EmailNotVerifiedException("Please verify your email before logging in.");
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(true, "Login successful", token, true);
    }

    public ApiResponse verifyEmail(String token) {

        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid verification link."));

        if (user.isEmailVerified()) {
            user.setVerificationToken(null);
            user.setVerificationTokenExpiry(null);
            userRepository.save(user);
            return new ApiResponse(true, "Email already verified. You can now login.");
        }

        if (user.getVerificationTokenExpiry() == null
                || user.getVerificationTokenExpiry().isBefore(LocalDateTime.now())) {
            user.setVerificationToken(null);
            user.setVerificationTokenExpiry(null);
            userRepository.save(user);
            return new ApiResponse(false, "Verification link has expired. Please request a new verification email.");
        }

        user.setEmailVerified(true);
        user.setVerificationToken(null);
        user.setVerificationTokenExpiry(null);
        userRepository.save(user);

        return new ApiResponse(true, "Email verified successfully. You can now login.");
    }

    public ApiResponse resendVerification(String email) {

        String normalizedEmail = email.toLowerCase().trim();

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.isEmailVerified()) {
            return new ApiResponse(true, "Your email is already verified. You can login.");
        }

        String token = generateSecureToken();
        user.setVerificationToken(token);
        user.setVerificationTokenExpiry(
                LocalDateTime.now().plusNanos(verificationTokenExpiryMillis * 1_000_000L)
        );

        userRepository.save(user);

        emailService.sendVerificationEmail(user.getEmail(), user.getName(), token);

        return new ApiResponse(true, "Verification email sent successfully");
    }

    public ApiResponse forgotPassword(String email) {

        String normalizedEmail = email.toLowerCase().trim();

        // Always return the same message to avoid account enumeration
        String genericMessage = "If an account exists for that email, a password reset link has been sent.";

        userRepository.findByEmail(normalizedEmail).ifPresent(user -> {
            String token = generateSecureToken();
            user.setResetToken(token);
            user.setResetTokenExpiry(
                    LocalDateTime.now().plusNanos(resetTokenExpiryMillis * 1_000_000L)
            );

            userRepository.save(user);

            emailService.sendPasswordResetEmail(user.getEmail(), user.getName(), token);
        });

        return new ApiResponse(true, genericMessage);
    }

    public ApiResponse resetPassword(String token, String newPassword) {

        User user = userRepository.findByResetToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid reset link."));

        if (user.getResetTokenExpiry() == null
                || user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            // Invalidate the expired token (single-use)
            user.setResetToken(null);
            user.setResetTokenExpiry(null);
            userRepository.save(user);

            throw new RuntimeException("Password reset link has expired. Please request a new one.");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);

        userRepository.save(user);

        return new ApiResponse(true, "Password updated successfully. You can now login.");
    }

    private String generateSecureToken() {
        byte[] bytes = new byte[32];
        secureRandom.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}