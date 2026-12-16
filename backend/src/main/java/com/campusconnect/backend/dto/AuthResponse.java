
package com.campusconnect.backend.dto;

public class AuthResponse {

    private Long id;
    private String name;
    private String email;
    private String studentId;
    private String department;
    private String academicYear;
    private String section;
    private String role;
    private String token;

    public AuthResponse() {
    }

    public AuthResponse(
            Long id,
            String name,
            String email,
            String studentId,
            String department,
            String academicYear,
            String section,
            String role) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.studentId = studentId;
        this.department = department;
        this.academicYear = academicYear;
        this.section = section;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getAcademicYear() {
        return academicYear;
    }

    public void setAcademicYear(String academicYear) {
        this.academicYear = academicYear;
    }

    public String getSection() {
        return section;
    }

    public void setSection(String section) {
        this.section = section;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
