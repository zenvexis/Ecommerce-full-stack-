package com.midterm.exams.repository;

import com.midterm.exams.entity.OtpToken;
import com.midterm.exams.entity.enums.OtpType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

public interface OtpTokenRepository extends JpaRepository<OtpToken, UUID> {
    Optional<OtpToken> findByIdAndUsedFalseAndExpiresAtAfter(UUID id, LocalDateTime now);
    void deleteAllByUserIdAndTypeAndUsedFalse(Long userId, OtpType type);
}





