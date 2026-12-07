package com.example.otplogin.dto.response;

public record VerifyCodeResponse(boolean verified, Long userId, String firstName, String lastName) {}
