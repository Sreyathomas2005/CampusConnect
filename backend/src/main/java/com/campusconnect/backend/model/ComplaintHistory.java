package com.campusconnect.backend.model;

import java.time.LocalDateTime;

import jakarta.persistence.Embeddable;

@Embeddable
public class ComplaintHistory {

    private String status;
    private String note;
    private LocalDateTime changedAt;

    public ComplaintHistory() {}

    public ComplaintHistory(String status, String note, LocalDateTime changedAt) {
        this.status = status;
        this.note = note;
        this.changedAt = changedAt;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }

    public LocalDateTime getChangedAt() {
        return changedAt;
    }

    public void setChangedAt(LocalDateTime changedAt) {
        this.changedAt = changedAt;
    }
}