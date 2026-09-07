package com.example.auth_api.controller;

import com.example.auth_api.dto.LoginRequest;
import com.example.auth_api.dto.RegisterRequest;
import com.example.auth_api.entity.User;
import com.example.auth_api.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }
@PostMapping("/register")
public User register(@Valid @RequestBody RegisterRequest request) {
    return authService.register(request);
}
   
    @PostMapping("/login")
    public String login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
