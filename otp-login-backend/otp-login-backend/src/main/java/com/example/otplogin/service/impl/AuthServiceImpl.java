package com.example.otplogin.service.impl;

import com.example.otplogin.dto.request.VerifyCodeRequest;
import com.example.otplogin.dto.response.VerifyCodeResponse;
import com.example.otplogin.entity.User;
import com.example.otplogin.exception.InvalidCodeException;
import com.example.otplogin.mapper.UserMapper;
import com.example.otplogin.repository.UserRepository;
import com.example.otplogin.service.AuthService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;

@Service
public class AuthServiceImpl implements AuthService {

    private static final String INVALID_MSG = "Invalid code. Please try again.";

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public AuthServiceImpl(UserRepository userRepository, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    @Override
    @Transactional(readOnly = true)
    public VerifyCodeResponse verifyCode(VerifyCodeRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        // Same error for "unknown email" and "wrong code" so emails can't be probed through this endpoint
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCodeException(INVALID_MSG));

        boolean match = MessageDigest.isEqual(
                user.getLoginCode().getBytes(StandardCharsets.UTF_8),
                request.code().getBytes(StandardCharsets.UTF_8));
        if (!match) {
            throw new InvalidCodeException(INVALID_MSG);
        }
        return userMapper.toVerifyResponse(user);
    }
}
