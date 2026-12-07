package com.example.otplogin.service;

import com.example.otplogin.dto.request.VerifyCodeRequest;
import com.example.otplogin.dto.response.VerifyCodeResponse;

public interface AuthService {
    VerifyCodeResponse verifyCode(VerifyCodeRequest request);
}
