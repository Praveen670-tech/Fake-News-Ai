package com.fake.news.backend_springboot.dto;

import java.time.LocalDateTime;

public class SessionDto {

    private Long id;
    private String email;
    private String username;
    private String role;
    private LocalDateTime loginTime;
    private LocalDateTime logoutTime;

    public SessionDto() {
    }

    public SessionDto(Long id, String email, String username, String role, LocalDateTime loginTime,
            LocalDateTime logoutTime) {
        this.id = id;
        this.email = email;
        this.username = username;
        this.role = role;
        this.loginTime = loginTime;
        this.logoutTime = logoutTime;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public LocalDateTime getLoginTime() {
        return loginTime;
    }

    public void setLoginTime(LocalDateTime loginTime) {
        this.loginTime = loginTime;
    }

    public LocalDateTime getLogoutTime() {
        return logoutTime;
    }

    public void setLogoutTime(LocalDateTime logoutTime) {
        this.logoutTime = logoutTime;
    }
}
