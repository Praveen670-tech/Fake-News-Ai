package com.fake.news.backend_springboot.Service;

import com.fake.news.backend_springboot.dto.AuthResponseDto;
import com.fake.news.backend_springboot.dto.LoginRequestDto;
import com.fake.news.backend_springboot.dto.SignupRequestDto;

public interface AuthService {

    void signup(SignupRequestDto dto);

    AuthResponseDto login(LoginRequestDto dto);

    void logout(String token);
}
