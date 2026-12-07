package com.example.otplogin.service;

import com.example.otplogin.dto.request.CheckoutRequest;
import com.example.otplogin.dto.response.CheckoutResponse;

public interface
CheckoutService {
    CheckoutResponse submit(CheckoutRequest request);
}
