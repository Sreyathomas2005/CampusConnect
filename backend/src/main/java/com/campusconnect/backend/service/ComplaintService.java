
package com.campusconnect.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.campusconnect.backend.dto.ComplaintRequest;
import com.campusconnect.backend.dto.UpdateComplaintRequest;
import com.campusconnect.backend.model.Complaint;
import com.campusconnect.backend.model.ComplaintStatusHistory;
import com.campusconnect.backend.model.Student;
import com.campusconnect.backend.repository.ComplaintRepository;
import com.campusconnect.backend.repository.StudentRepository;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final NotificationService notificationService;
    private final StudentRepository studentRepository;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            NotificationService notificationService,
            StudentRepository studentRepository) {
        this.complaintRepository = complaintRepository;
        this.notificationService = notificationService;
        this.studentRepository = studentRepository;
    }

    public Complaint submitComplaint(ComplaintRequest request, String email) {

        if (request.getTitle() == null || request.getTitle().isBlank()
                || request.getDescription() == null || request.getDescription().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Title and description are required."
            );
        }

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student account not found."
                ));

        Complaint complaint = new Complaint();

        complaint.setTitle(request.getTitle().trim());
        complaint.setCategory(request.getCategory());
        complaint.setDepartment(request.getDepartment());
        complaint.setLocation(request.getLocation());
        complaint.setDescription(request.getDescription().trim());
        complaint.setStudentName(student.getName());
        complaint.setStudentEmail(student.getEmail());

        complaint.setStatus("PENDING");
        complaint.setPriority("MEDIUM");

        complaint.getStatusHistory().add(
                new ComplaintStatusHistory("PENDING", "Complaint submitted")
        );

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getMyComplaints(String email) {
        return complaintRepository
                .findByStudentEmailIgnoreCaseOrderByCreatedAtDesc(email);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAllByOrderByCreatedAtDesc();
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found."
                ));
    }

    public Complaint getComplaintByIdForStudent(Long id, String email) {

        Complaint complaint = getComplaintById(id);

        if (!complaint.getStudentEmail().equalsIgnoreCase(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view this complaint."
            );
        }

        return complaint;
    }

    @Transactional
    public Complaint updateComplaint(Long id, UpdateComplaintRequest request) {

        Complaint complaint = getComplaintById(id);

        boolean statusChanged = false;

        if (request.getStatus() != null && !request.getStatus().isBlank()) {

            String newStatus = request.getStatus().trim().toUpperCase();

            if (!List.of("PENDING", "IN_PROGRESS", "RESOLVED", "REJECTED")
                    .contains(newStatus)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid complaint status."
                );
            }

            if (!newStatus.equals(complaint.getStatus())) {

                complaint.setStatus(newStatus);
                statusChanged = true;

                String note = request.getNote() == null
                        || request.getNote().isBlank()
                        ? "Status updated to " + newStatus
                        : request.getNote().trim();

                complaint.getStatusHistory().add(
                        new ComplaintStatusHistory(newStatus, note)
                );
            }
        }

        if (request.getPriority() != null && !request.getPriority().isBlank()) {

            String newPriority = request.getPriority().trim().toUpperCase();

            if (!List.of("LOW", "MEDIUM", "HIGH", "URGENT")
                    .contains(newPriority)) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid complaint priority."
                );
            }

            complaint.setPriority(newPriority);
        }

        Complaint savedComplaint = complaintRepository.save(complaint);

        if (statusChanged) {
            notificationService.createNotification(
                    savedComplaint.getStudentEmail(),
                    savedComplaint.getId(),
                    savedComplaint.getTitle(),
                    savedComplaint.getStatus()
            );
        }

        return savedComplaint;
    }
}
