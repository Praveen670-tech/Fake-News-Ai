package com.fake.news.backend_springboot.Controller;

import com.fake.news.backend_springboot.Service.AuthService;
import com.fake.news.backend_springboot.dto.ApiResponse;
import com.fake.news.backend_springboot.dto.AuthResponseDto;
import com.fake.news.backend_springboot.dto.LoginRequestDto;
import com.fake.news.backend_springboot.dto.SignupRequestDto;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/signup")
    public ApiResponse<String> signup(@RequestBody SignupRequestDto req) {
        service.signup(req);
        return new ApiResponse<>(true, "Signup Success");
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponseDto> login(@RequestBody LoginRequestDto req) {
        AuthResponseDto auth = service.login(req);
        return new ApiResponse<>(true, "Login Success", auth);
    }

    @PostMapping("/logout")
    public ApiResponse<String> logout(@RequestHeader("Authorization") String token) {
        service.logout(token);
        return new ApiResponse<>(true, "Logout Success");
    }

}
