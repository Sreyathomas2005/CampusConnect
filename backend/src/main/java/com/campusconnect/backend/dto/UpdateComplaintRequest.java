
package com.campusconnect.backend.dto;

public class UpdateComplaintRequest {

    private String status;
    private String priority;
    private String note;

    public UpdateComplaintRequest() {
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }
}
