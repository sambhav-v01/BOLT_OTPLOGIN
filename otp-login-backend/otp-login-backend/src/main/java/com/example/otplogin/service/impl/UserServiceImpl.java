package com.example.otplogin.service.impl;

import com.example.otplogin.dto.request.RegisterRequest;
import com.example.otplogin.dto.response.RecognitionResponse;
import com.example.otplogin.dto.response.RegisterResponse;
import com.example.otplogin.entity.User;
import com.example.otplogin.exception.DuplicateEmailException;
import com.example.otplogin.mapper.UserMapper;
import com.example.otplogin.repository.UserRepository;
import com.example.otplogin.service.UserService;
import com.example.otplogin.util.CodeGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final CodeGenerator codeGenerator;

    public UserServiceImpl(UserRepository userRepository, UserMapper userMapper, CodeGenerator codeGenerator) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.codeGenerator = codeGenerator;
    }

    @Override
    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        String email = normalize(request.email());
        if (userRepository.existsByEmail(email)) {
            throw new DuplicateEmailException("This email is already registered");
        }
        User saved = userRepository.save(userMapper.toEntity(request, email, codeGenerator.generateSixDigitCode()));
        return userMapper.toRegisterResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public RecognitionResponse recognize(String email) {
        return new RecognitionResponse(userRepository.existsByEmail(normalize(email)));
    }

    private String normalize(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
