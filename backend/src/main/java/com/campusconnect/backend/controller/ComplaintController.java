
package com.campusconnect.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.campusconnect.backend.dto.ComplaintRequest;
import com.campusconnect.backend.dto.UpdateComplaintRequest;
import com.campusconnect.backend.model.Complaint;
import com.campusconnect.backend.service.ComplaintService;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ResponseEntity<Complaint> submitComplaint(
            @RequestBody ComplaintRequest request,
            @AuthenticationPrincipal String email) {

        Complaint complaint = complaintService.submitComplaint(request, email);

        return ResponseEntity.status(HttpStatus.CREATED).body(complaint);
    }

    @GetMapping("/my")
    public ResponseEntity<List<Complaint>> getMyComplaints(
            @AuthenticationPrincipal String email) {

        return ResponseEntity.ok(
                complaintService.getMyComplaints(email)
        );
    }

    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {

        return ResponseEntity.ok(
                complaintService.getAllComplaints()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(
            @PathVariable Long id,
            @AuthenticationPrincipal String email,
            Authentication authentication) {

        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_ADMIN"));

        Complaint complaint = isAdmin
                ? complaintService.getComplaintById(id)
                : complaintService.getComplaintByIdForStudent(id, email);

        return ResponseEntity.ok(complaint);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Complaint> updateComplaint(
            @PathVariable Long id,
            @RequestBody UpdateComplaintRequest request) {

        return ResponseEntity.ok(
                complaintService.updateComplaint(id, request)
        );
    }
}
