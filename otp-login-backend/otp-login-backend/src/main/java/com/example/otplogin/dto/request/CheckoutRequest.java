package com.example.otplogin.dto.request;

import jakarta.validation.constraints.*;

public record CheckoutRequest(
        @NotBlank(message = "Email is required")
        @Email(message = "Email is not valid") String email,

        @NotBlank(message = "Phone is required")

        @Pattern(regexp = "^[0-9+\\-\\s()]{7,20}$", message = "Phone number is not valid") String phone,

        @NotBlank(message = "Shipping address is required")
        @Size(max = 500) String shippingAddress,

        Long userId   // optional: set by the frontend when the user has logged in
) {}
