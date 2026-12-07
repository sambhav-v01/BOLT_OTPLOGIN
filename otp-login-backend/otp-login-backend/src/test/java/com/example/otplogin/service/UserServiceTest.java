package com.example.otplogin.service;

import com.example.otplogin.dto.request.RegisterRequest;
import com.example.otplogin.dto.response.RegisterResponse;
import com.example.otplogin.entity.User;
import com.example.otplogin.exception.DuplicateEmailException;
import com.example.otplogin.mapper.UserMapper;
import com.example.otplogin.repository.UserRepository;
import com.example.otplogin.service.impl.UserServiceImpl;
import com.example.otplogin.util.CodeGenerator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class UserServiceTest {

    private UserRepository repo;
    private UserServiceImpl service;

    @BeforeEach
    void setUp() {
        repo = Mockito.mock(UserRepository.class);
        service = new UserServiceImpl(repo, new UserMapper(), new CodeGenerator());
    }

    @Test
    void register_createsUserWithSixDigitCode() {
        when(repo.existsByEmail("a@b.com")).thenReturn(false);
        when(repo.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(1L);
            return u;
        });

        RegisterResponse res = service.register(new RegisterRequest(" A@B.com ", "Ann", "Lee"));

        assertEquals("a@b.com", res.email());
        assertTrue(res.code().matches("\\d{6}"));
    }

    @Test
    void register_duplicateEmail_throws() {
        when(repo.existsByEmail("a@b.com")).thenReturn(true);
        assertThrows(DuplicateEmailException.class,
                () -> service.register(new RegisterRequest("a@b.com", "Ann", "Lee")));
    }

    @Test
    void codeGenerator_alwaysSixDigits() {
        CodeGenerator g = new CodeGenerator();
        for (int i = 0; i < 1000; i++) assertTrue(g.generateSixDigitCode().matches("\\d{6}"));
    }
}
