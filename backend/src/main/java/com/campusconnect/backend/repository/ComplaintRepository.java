
package com.campusconnect.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.campusconnect.backend.model.Complaint;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByStudentEmailIgnoreCaseOrderByCreatedAtDesc(String email);

    List<Complaint> findAllByOrderByCreatedAtDesc();

}

