package com.example.otplogin.mapper;

import com.example.otplogin.dto.request.CheckoutRequest;
import com.example.otplogin.dto.response.CheckoutResponse;
import com.example.otplogin.entity.CheckoutOrder;
import org.springframework.stereotype.Component;

@Component
public class CheckoutMapper {

    public CheckoutOrder toEntity(CheckoutRequest req, String normalizedEmail) {
        return CheckoutOrder.builder()
                .userId(req.userId())
                .email(normalizedEmail)
                .phone(req.phone().trim())
                .shippingAddress(req.shippingAddress().trim())
                .build();
    }

    public CheckoutResponse toResponse(CheckoutOrder o) {
        return new CheckoutResponse(o.getId(), "Order recorded successfully");
    }
}
