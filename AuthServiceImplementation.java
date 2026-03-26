package com.fake.news.backend_springboot.ServiceImplementation;

import com.fake.news.backend_springboot.Entity.Admin;
import com.fake.news.backend_springboot.Entity.Role;
import com.fake.news.backend_springboot.Entity.Token;
import com.fake.news.backend_springboot.Entity.User;
import com.fake.news.backend_springboot.Repository.AdminRepository;
import com.fake.news.backend_springboot.Repository.RoleRepository;
import com.fake.news.backend_springboot.Repository.TokenRepository;
import com.fake.news.backend_springboot.Repository.UserRepository;
import com.fake.news.backend_springboot.Security.JwtUtil;
import com.fake.news.backend_springboot.Service.AuthService;
import com.fake.news.backend_springboot.dto.AuthResponseDto;
import com.fake.news.backend_springboot.dto.LoginRequestDto;
import com.fake.news.backend_springboot.dto.RoleDto;
import com.fake.news.backend_springboot.dto.SignupRequestDto;
import com.fake.news.backend_springboot.dto.UserDto;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthServiceImplementation implements AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private TokenRepository tokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // ================= SIGNUP =================
    @Override
    public void signup(SignupRequestDto dto) {

        String requestedRole = dto.getRole();
        if (requestedRole == null || requestedRole.isBlank()) {
            requestedRole = "USER";
        }

        String roleName = "ROLE_" + requestedRole.toUpperCase();

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        User user = new User();
        user.setName(dto.getName());
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        Set<Role> roles = new HashSet<>();
        roles.add(role);
        user.setRoles(roles);

        userRepository.save(user);

        // 🔥 ADMIN TABLE ENTRY (100% GUARANTEED)
        if ("ROLE_ADMIN".equals(role.getName())) {

            // avoid duplicate admin entry
            adminRepository.findByEmail(user.getEmail())
                    .ifPresent(a -> {
                        throw new RuntimeException("Admin already exists");
                    });

            Admin admin = new Admin();
            admin.setEmail(user.getEmail());
            admin.setUser(user);

            adminRepository.save(admin);
        }
    }

    // ================= LOGIN =================
    @Override
    public AuthResponseDto login(LoginRequestDto dto) {

        User user;

        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            user = userRepository.findByEmail(dto.getEmail())
                    .orElseThrow(() -> new RuntimeException("User not found"));
        } else if (dto.getUsername() != null && !dto.getUsername().isBlank()) {
            user = userRepository.findByUsername(dto.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
        } else {
            throw new RuntimeException("Email or username is required");
        }

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // 🔥 ROLE SELECTION (NO iterator bug)
        String role = user.getRoles().stream()
                .map(Role::getName)
                .filter(r -> r.equals("ROLE_ADMIN") || r.equals("ROLE_USER"))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Role not assigned"));

        String token = jwtUtil.generateToken(user.getEmail(), role);

        Set<RoleDto> roleDtos = user.getRoles()
                .stream()
                .map(r -> new RoleDto(r.getId(), r.getName()))
                .collect(Collectors.toSet());

        UserDto userDto = new UserDto(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                roleDtos
        );

        // 🔥 Save token and session info
        Token t = new Token();
        t.setToken(token);
        t.setEmail(user.getEmail());
        t.setUsername(user.getUsername());
        t.setRole(role);
        t.setLoginTime(LocalDateTime.now());
        tokenRepository.save(t);

        return new AuthResponseDto(token, role, userDto);
    }

    @Override
    public void logout(String token) {
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        
        tokenRepository.findByToken(token).ifPresent(t -> {
            t.setLogoutTime(LocalDateTime.now());
            tokenRepository.save(t);
        });
    }
}
