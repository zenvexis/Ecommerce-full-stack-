package com.midterm.exams.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class OtpVerificationRequest {
    @NotNull
    private UUID otpId;

    @NotBlank
    private String code;
}





