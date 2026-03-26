package com.fake.news.backend_springboot.Controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TestController {

    @GetMapping("/test")
    public String test(Authentication auth) {
        return "Logged in user email = " + auth.getName();
    }
}

