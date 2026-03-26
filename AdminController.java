package com.fake.news.backend_springboot.Controller;

import com.fake.news.backend_springboot.Entity.Token;
import com.fake.news.backend_springboot.Repository.TokenRepository;
import com.fake.news.backend_springboot.dto.ApiResponse;
import com.fake.news.backend_springboot.dto.SessionDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private TokenRepository tokenRepository;

    @GetMapping("/sessions")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<List<SessionDto>> getAllSessions() {
        List<Token> sessions = tokenRepository.findAll();
        List<SessionDto> dto = sessions.stream()
                .map(t -> new SessionDto(t.getId(), t.getEmail(), t.getUsername(), t.getRole(), t.getLoginTime(),
                        t.getLogoutTime()))
                .collect(Collectors.toList());
        return new ApiResponse<>(true, "Sessions retrieved successfully", dto);
    }
}
