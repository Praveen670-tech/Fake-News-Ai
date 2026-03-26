package com.fake.news.backend_springboot.Scheduler;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.fake.news.backend_springboot.Service.EmailService;

@Component
public class AdminEmailScheduler {

    @Autowired
    private EmailService emailService;

    // Every 10 minutes
    @Scheduled(cron = "0 0/10 * * * ?")
    public void sendAdminMail() {

        String[] adminMail = { "praveen1606feb@gmail.com" };

        emailService.sendEmail(
            adminMail,
            "ADMIN ALERT - Fake News System",
            "Hello Admin 👑\n\nThis is an automated cron mail.\n\nSystem is running fine."
        );
    }
}
