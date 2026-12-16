
package com.campusconnect.backend.controller;

import java.util.List;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.service.NotificationService;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping("/my")
    public List<Notification> getMyNotifications(
            @AuthenticationPrincipal String email) {
        return notificationService.getMyNotifications(email);
    }

    @PatchMapping("/{id}/read")
    public Notification markAsRead(
            @PathVariable Long id,
            @AuthenticationPrincipal String email) {
        return notificationService.markAsRead(id, email);
    }

    @PatchMapping("/read-all")
    public List<Notification> markAllAsRead(
            @AuthenticationPrincipal String email) {
        return notificationService.markAllAsRead(email);
    }
}
