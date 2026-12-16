
package com.campusconnect.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.repository.NotificationRepository;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public Notification createNotification(
            String studentEmail,
            Long complaintId,
            String complaintTitle,
            String status) {

        Notification notification = new Notification();

        notification.setStudentEmail(studentEmail);
        notification.setComplaintId(complaintId);
        notification.setTitle("Complaint status updated");
        notification.setMessage(
                "Your complaint \"" + complaintTitle
                + "\" is now "
                + status.replace("_", " ").toLowerCase() + "."
        );

        return notificationRepository.save(notification);
    }

    public List<Notification> getMyNotifications(String email) {
        return notificationRepository
                .findByStudentEmailIgnoreCaseOrderByCreatedAtDesc(email);
    }

    public Notification markAsRead(Long id, String email) {

        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Notification not found."
                ));

        if (!notification.getStudentEmail().equalsIgnoreCase(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot access another student's notification."
            );
        }

        notification.setRead(true);

        return notificationRepository.save(notification);
    }

    public List<Notification> markAllAsRead(String email) {

        List<Notification> notifications = getMyNotifications(email);

        notifications.forEach(notification ->
                notification.setRead(true)
        );

        return notificationRepository.saveAll(notifications);
    }
}
