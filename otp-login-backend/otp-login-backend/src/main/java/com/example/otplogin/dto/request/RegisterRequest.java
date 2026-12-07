package com.example.otplogin.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Email is required")
        @Email(message = "Email is not valid")
        @Size(max = 255) String email,

        @NotBlank(message = "First name is required")
        @Size(max = 100) String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 100) String lastName
) {}
