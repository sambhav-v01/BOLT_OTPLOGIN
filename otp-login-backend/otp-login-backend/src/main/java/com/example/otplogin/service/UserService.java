package com.example.otplogin.service;

import com.example.otplogin.dto.request.RegisterRequest;
import com.example.otplogin.dto.response.RecognitionResponse;
import com.example.otplogin.dto.response.RegisterResponse;

public interface UserService {
    RegisterResponse register(RegisterRequest request);
    RecognitionResponse recognize(String email);
}
