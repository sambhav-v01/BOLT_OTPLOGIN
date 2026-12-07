package com.example.otplogin.dto.response;

public record RegisterResponse(Long userId, String email, String firstName, String lastName, String code) {}
