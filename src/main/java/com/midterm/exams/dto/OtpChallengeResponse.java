package com.midterm.exams.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OtpChallengeResponse {
    private UUID otpId;
    private LocalDateTime expiresAt;
    private String message;
}


