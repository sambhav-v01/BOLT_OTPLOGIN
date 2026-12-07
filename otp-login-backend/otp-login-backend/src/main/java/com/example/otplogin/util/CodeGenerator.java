package com.example.otplogin.util;

import org.springframework.stereotype.Component;

import java.security.SecureRandom;

@Component
public class CodeGenerator {

    private final SecureRandom random = new SecureRandom();

    /** Returns a zero-padded 6-digit numeric code, e.g. "004821". */
    public String generateSixDigitCode() {
        return String.format("%06d", random.nextInt(1_000_000));
    }
}
