package com.example.otplogin.mapper;

import com.example.otplogin.dto.request.RegisterRequest;
import com.example.otplogin.dto.response.RegisterResponse;
import com.example.otplogin.dto.response.VerifyCodeResponse;
import com.example.otplogin.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(RegisterRequest req, String normalizedEmail, String code) {
        return User.builder()
                .email(normalizedEmail)
                .firstName(req.firstName().trim())
                .lastName(req.lastName().trim())
                .loginCode(code)
                .build();
    }

    public RegisterResponse toRegisterResponse(User u) {
        return new RegisterResponse(u.getId(), u.getEmail(), u.getFirstName(), u.getLastName(), u.getLoginCode());
    }

    public VerifyCodeResponse toVerifyResponse(User u) {
        return new VerifyCodeResponse(true, u.getId(), u.getFirstName(), u.getLastName());
    }
}
