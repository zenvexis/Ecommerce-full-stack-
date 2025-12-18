package com.midterm.exams.controller;

import com.midterm.exams.entity.User;
import com.midterm.exams.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/paginated")
    public ResponseEntity<Page<User>> getAllUsersPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
        return ResponseEntity.ok(userService.getAllUsers(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        try {
            User user = userService.getUserById(id);
            return ResponseEntity.ok(user);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody User user) {
        try {
            User createdUser = userService.createUser(user, passwordEncoder);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User user) {
        try {
            User updatedUser = userService.updateUser(id, user);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // findBy methods
    @GetMapping("/first-name/{firstName}")
    public ResponseEntity<List<User>> findByFirstName(@PathVariable String firstName) {
        return ResponseEntity.ok(userService.findByFirstName(firstName));
    }

    @GetMapping("/last-name/{lastName}")
    public ResponseEntity<List<User>> findByLastName(@PathVariable String lastName) {
        return ResponseEntity.ok(userService.findByLastName(lastName));
    }

    @GetMapping("/exists/username/{username}")
    public ResponseEntity<Boolean> existsByUsername(@PathVariable String username) {
        return ResponseEntity.ok(userService.existsByUsername(username));
    }

    @GetMapping("/exists/email/{email}")
    public ResponseEntity<Boolean> existsByEmail(@PathVariable String email) {
        return ResponseEntity.ok(userService.existsByEmail(email));
    }

    // Location-based queries
    @GetMapping("/province/code/{provinceCode}")
    public ResponseEntity<List<User>> findByProvinceCode(@PathVariable String provinceCode) {
        return ResponseEntity.ok(userService.findByProvinceCode(provinceCode));
    }

    @GetMapping("/province/name/{provinceName}")
    public ResponseEntity<List<User>> findByProvinceName(@PathVariable String provinceName) {
        return ResponseEntity.ok(userService.findByProvinceName(provinceName));
    }

    @GetMapping("/district/code/{districtCode}")
    public ResponseEntity<List<User>> findByDistrictCode(@PathVariable String districtCode) {
        return ResponseEntity.ok(userService.findByDistrictCode(districtCode));
    }

    @GetMapping("/sector/code/{sectorCode}")
    public ResponseEntity<List<User>> findBySectorCode(@PathVariable String sectorCode) {
        return ResponseEntity.ok(userService.findBySectorCode(sectorCode));
    }

    @GetMapping("/village/code/{villageCode}")
    public ResponseEntity<List<User>> findByVillageCode(@PathVariable String villageCode) {
        return ResponseEntity.ok(userService.findByVillageCode(villageCode));
    }
}

