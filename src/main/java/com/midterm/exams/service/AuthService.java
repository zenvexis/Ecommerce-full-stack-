package com.midterm.exams.service;

import com.midterm.exams.dto.*;
import com.midterm.exams.entity.OtpToken;
import com.midterm.exams.entity.Role;
import com.midterm.exams.entity.User;
import com.midterm.exams.entity.Village;
import com.midterm.exams.entity.enums.OtpType;
import com.midterm.exams.repository.RoleRepository;
import com.midterm.exams.repository.UserRepository;
import com.midterm.exams.repository.VillageRepository;
import com.midterm.exams.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthService {
    private static final Duration REGISTRATION_TTL = Duration.ofMinutes(10);
    private static final Duration LOGIN_TTL = Duration.ofMinutes(5);
    private static final Duration PASSWORD_RESET_TTL = Duration.ofMinutes(10);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private VillageRepository villageRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private OtpService otpService;

    @Autowired
    private EmailService emailService;

    @Transactional
    public OtpChallengeResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username is already taken!");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already in use!");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setEnabled(false);
        user.setEmailVerified(false);

        if (request.getVillageId() != null) {
            Village village = villageRepository.findById(request.getVillageId())
                    .orElseThrow(() -> new RuntimeException("Village not found"));
            user.setVillage(village);
        }

        Role userRole = roleRepository.findByName("USER")
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setName("USER");
                    return roleRepository.save(newRole);
                });
        user.getRoles().add(userRole);

        User savedUser = userRepository.save(user);

        OtpToken otp = otpService.createToken(savedUser, OtpType.REGISTRATION, REGISTRATION_TTL);
        sendOtpEmail(savedUser, otp, "Account verification", "Use the code below to verify your account:");

        return new OtpChallengeResponse(otp.getId(), otp.getExpiresAt(), "Verification OTP sent to email");
    }

    @Transactional
    public void verifyRegistration(OtpVerificationRequest request) {
        OtpToken otp = otpService.consumeToken(request.getOtpId(), request.getCode(), OtpType.REGISTRATION);
        User user = otp.getUser();
        user.setEnabled(true);
        user.setEmailVerified(true);
        userRepository.save(user);
    }

    public OtpChallengeResponse initiateLogin(LoginRequest request) {
        // Allow login by username OR email (user can type either in the username field)
        User user = userRepository.findByUsername(request.getUsername())
                .orElseGet(() -> userRepository.findByEmail(request.getUsername())
                        .orElseThrow(() -> new RuntimeException("Invalid username or password")));

        if (!user.isEmailVerified()) {
            throw new RuntimeException("Account email is not verified");
        }

        if (!user.isEnabled()) {
            throw new RuntimeException("Account is disabled. Please contact support.");
        }

        // Manually verify password using the configured encoder to avoid any
        // AuthenticationManager / UserDetails mismatch issues.
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }

        OtpToken otp = otpService.createToken(user, OtpType.LOGIN, LOGIN_TTL);
        sendOtpEmail(user, otp, "Login confirmation", "Use this code to finish logging into your account:");

        return new OtpChallengeResponse(otp.getId(), otp.getExpiresAt(), "Login OTP sent to email");
    }

    @Transactional
    public JwtResponse completeLogin(OtpVerificationRequest request) {
        OtpToken otp = otpService.consumeToken(request.getOtpId(), request.getCode(), OtpType.LOGIN);
        User user = otp.getUser();

        String jwt = jwtUtils.generateJwtToken(user.getUsername());
        Set<String> roles = user.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.toSet());

        return new JwtResponse(jwt, "Bearer", user.getId(), user.getUsername(), user.getEmail(), roles);
    }

    public OtpChallengeResponse initiatePasswordReset(PasswordResetRequest request) {
        return userRepository.findByEmail(request.getEmail())
                .map(user -> {
                    OtpToken otp = otpService.createToken(user, OtpType.PASSWORD_RESET, PASSWORD_RESET_TTL);
                    sendOtpEmail(user, otp, "Password reset", "Use this code to reset your password:");
                    return new OtpChallengeResponse(otp.getId(), otp.getExpiresAt(), "Password reset OTP sent to email");
                })
                .orElseGet(() -> new OtpChallengeResponse(null, null, "If the email exists we will send a reset code"));
    }

    @Transactional
    public void completePasswordReset(PasswordResetConfirmRequest request) {
        OtpToken otp = otpService.consumeToken(request.getOtpId(), request.getCode(), OtpType.PASSWORD_RESET);
        User user = otp.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    private void sendOtpEmail(User user, OtpToken otp, String subject, String intro) {
        String body = intro + "\n\nOTP Code: " + otp.getCode() +
                "\nExpires at: " + otp.getExpiresAt() +
                "\n\nIf you did not request this, please ignore this email.";
        emailService.sendOtp(user.getEmail(), subject, body);
    }
}

