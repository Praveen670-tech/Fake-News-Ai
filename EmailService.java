package com.fake.news.backend_springboot.Service;

public interface EmailService {
    void sendEmail(String[] to, String subject, String text);
}
