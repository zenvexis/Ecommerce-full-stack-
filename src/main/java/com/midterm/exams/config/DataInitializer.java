package com.midterm.exams.config;

import com.midterm.exams.entity.Role;
import com.midterm.exams.entity.User;
import com.midterm.exams.repository.RoleRepository;
import com.midterm.exams.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initDefaultAdmin(UserRepository userRepository,
                                              RoleRepository roleRepository,
                                              PasswordEncoder passwordEncoder) {
        return args -> {
            // If any user already has ADMIN role, do nothing
            boolean adminExists = userRepository.findAll().stream()
                    .anyMatch(user -> user.getRoles().stream()
                            .anyMatch(role -> "ADMIN".equalsIgnoreCase(role.getName())));
            if (adminExists) {
                return;
            }

            // Ensure ADMIN role exists
            Role adminRole = roleRepository.findByName("ADMIN")
                    .orElseGet(() -> {
                        Role r = new Role();
                        r.setName("ADMIN");
                        return roleRepository.save(r);
                    });

            // Create default admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("muhirehillary720@gmail.com");
            admin.setPassword(passwordEncoder.encode("hilary23"));
            admin.setFirstName("Default");
            admin.setLastName("Admin");
            admin.setEnabled(true);
            admin.setEmailVerified(true);
            admin.getRoles().add(adminRole);

            userRepository.save(admin);
        };
    }
}



