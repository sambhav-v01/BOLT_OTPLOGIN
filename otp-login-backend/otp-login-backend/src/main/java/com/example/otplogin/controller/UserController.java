package com.example.otplogin.controller;

import com.example.otplogin.dto.request.RegisterRequest;
import com.example.otplogin.dto.response.RecognitionResponse;
import com.example.otplogin.dto.response.RegisterResponse;
import com.example.otplogin.service.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@Validated
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.register(request));
    }

    @GetMapping("/recognize")
    public ResponseEntity<RecognitionResponse> recognize(
            @RequestParam @NotBlank(message = "Email is required") @Email(message = "Email is not valid") String email) {
        return ResponseEntity.ok(userService.recognize(email));
    }
}
