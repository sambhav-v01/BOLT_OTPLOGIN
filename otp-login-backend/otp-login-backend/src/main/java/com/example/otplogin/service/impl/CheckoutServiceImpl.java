package com.example.otplogin.service.impl;

import com.example.otplogin.dto.request.CheckoutRequest;
import com.example.otplogin.dto.response.CheckoutResponse;
import com.example.otplogin.entity.CheckoutOrder;
import com.example.otplogin.exception.ResourceNotFoundException;
import com.example.otplogin.mapper.CheckoutMapper;
import com.example.otplogin.repository.CheckoutRepository;
import com.example.otplogin.repository.UserRepository;
import com.example.otplogin.service.CheckoutService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class CheckoutServiceImpl implements CheckoutService {

    private final CheckoutRepository checkoutRepository;
    private final UserRepository userRepository;
    private final CheckoutMapper checkoutMapper;

    public CheckoutServiceImpl(CheckoutRepository checkoutRepository, UserRepository userRepository,
                               CheckoutMapper checkoutMapper) {
        this.checkoutRepository = checkoutRepository;
        this.userRepository = userRepository;
        this.checkoutMapper = checkoutMapper;
    }

    @Override
    @Transactional
    public CheckoutResponse submit(CheckoutRequest request) {
        if (request.userId() != null && !userRepository.existsById(request.userId())) {
            throw new ResourceNotFoundException("User not found");
        }
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        CheckoutOrder saved = checkoutRepository.save(checkoutMapper.toEntity(request, email));
        return checkoutMapper.toResponse(saved);
    }
}
