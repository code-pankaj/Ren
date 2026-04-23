package com.ren.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

/**
 * Service for sending emails via SMTP (Gmail).
 * Supports both configured sender and user-provided sender addresses.
 */
@Service
@RequiredArgsConstructor
public class EmailService {
    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${ren.mail.from}")
    private String defaultFrom;

    /**
     * Send an email.
     *
     * @param to      recipient email address
     * @param subject email subject line
     * @param body    email message body
     */
    public void sendEmail(String to, String subject, String body) {
        sendEmail(to, subject, body, defaultFrom);
    }

    /**
     * Send an email with a custom from address.
     *
     * @param to      recipient email address
     * @param subject email subject line
     * @param body    email message body
     * @param from    sender email address
     */
    public void sendEmail(String to, String subject, String body, String from) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(from);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);

            mailSender.send(message);
            log.info("[Email] Successfully sent to {} – Subject: '{}'", to, subject);
        } catch (Exception e) {
            log.error("[Email] Failed to send to {} – {}", to, e.getMessage());
            throw new RuntimeException("Failed to send email to " + to + ": " + e.getMessage(), e);
        }
    }
}
