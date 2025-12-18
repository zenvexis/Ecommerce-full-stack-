package com.midterm.exams.service;

import com.midterm.exams.entity.OtpToken;
import com.midterm.exams.entity.User;
import com.midterm.exams.entity.enums.OtpType;
import com.midterm.exams.repository.OtpTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class OtpService {

    private static final SecureRandom RANDOM = new SecureRandom();
    private final OtpTokenRepository otpTokenRepository;

    public OtpToken createToken(User user, OtpType type, Duration ttl) {
        otpTokenRepository.deleteAllByUserIdAndTypeAndUsedFalse(user.getId(), type);

        OtpToken token = new OtpToken();
        token.setUser(user);
        token.setType(type);
        token.setCode(generateCode());
        token.setExpiresAt(LocalDateTime.now().plus(ttl));
        return otpTokenRepository.save(token);
    }

    public OtpToken consumeToken(UUID tokenId, String code, OtpType type) {
        OtpToken otp = otpTokenRepository.findByIdAndUsedFalseAndExpiresAtAfter(tokenId, LocalDateTime.now())
                .orElseThrow(() -> new IllegalArgumentException("OTP is invalid or expired"));

        if (otp.getType() != type) {
            throw new IllegalArgumentException("OTP type mismatch");
        }

        if (!otp.getCode().equals(code)) {
            throw new IllegalArgumentException("Invalid OTP code");
        }

        otp.setUsed(true);
        otp.setUsedAt(LocalDateTime.now());
        return otpTokenRepository.save(otp);
    }

    private String generateCode() {
        int value = RANDOM.nextInt(900_000) + 100_000;
        return String.format("%06d", value);
    }
}


