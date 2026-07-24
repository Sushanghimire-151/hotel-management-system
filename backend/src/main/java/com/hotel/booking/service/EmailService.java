package com.hotel.booking.service;

import com.hotel.booking.entity.Booking;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.enabled:false}")
    private boolean mailEnabled;

    public void sendBookingConfirmation(Booking booking) {
        String subject = "Booking Confirmed - Room " + booking.getRoom().getRoomNumber();
        String body = String.format(
                "Hi %s,%n%nYour booking has been confirmed.%n%nRoom: %s (%s)%nCheck-in: %s%nCheck-out: %s%nTotal Price: $%.2f%n%nThank you for choosing us!",
                booking.getUser().getFullName(),
                booking.getRoom().getRoomNumber(),
                booking.getRoom().getType(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getTotalPrice());
        send(booking.getUser().getEmail(), subject, body);
    }

    public void sendBookingCancellation(Booking booking) {
        String subject = "Booking Cancelled - Room " + booking.getRoom().getRoomNumber();
        String body = String.format(
                "Hi %s,%n%nYour booking for Room %s (%s) from %s to %s has been cancelled.%n%nIf this wasn't you, please contact support.",
                booking.getUser().getFullName(),
                booking.getRoom().getRoomNumber(),
                booking.getRoom().getType(),
                booking.getCheckInDate(),
                booking.getCheckOutDate());
        send(booking.getUser().getEmail(), subject, body);
    }

    private void send(String to, String subject, String body) {
        if (!mailEnabled) {
            log.info("[EMAIL DISABLED] Would send to {} | Subject: {} | Body: {}", to, subject, body);
            return;
        }
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }
}
