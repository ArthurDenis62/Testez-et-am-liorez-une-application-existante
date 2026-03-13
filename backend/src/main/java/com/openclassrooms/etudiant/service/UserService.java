package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.entities.User;
import com.openclassrooms.etudiant.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.Optional;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

@Slf4j
@Service
@Transactional
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public void register(User user) {
        Assert.notNull(user, "User must not be null");
        log.info("Registering new user");

        String normalizedLogin = user.getLogin() == null ? null : user.getLogin().trim().toLowerCase();
        Assert.hasText(normalizedLogin, "Login must not be empty");
        user.setLogin(normalizedLogin);

        Optional<User> optionalUser = userRepository.findByLoginIgnoreCase(normalizedLogin);
        if (optionalUser.isPresent()) {
            throw new IllegalArgumentException("User with login " + normalizedLogin + " already exists");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        try {
            userRepository.save(user);
        } catch (DataIntegrityViolationException exception) {
            throw new IllegalArgumentException("User with login " + normalizedLogin + " already exists");
        }
    }

    public String login(String login, String password) {
        Assert.notNull(login, "Login must not be null");
        Assert.notNull(password, "Password must not be null");
        String normalizedLogin = login.trim().toLowerCase();
        User user = userRepository.findByLoginIgnoreCase(normalizedLogin)
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException("Invalid credentials");
        }
        return jwtService.generateToken(user);
    }


}
