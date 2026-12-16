
package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.AuthResponse;
import com.campusconnect.backend.dto.LoginRequest;
import com.campusconnect.backend.dto.RegisterRequest;
import com.campusconnect.backend.model.Student;
import com.campusconnect.backend.repository.StudentRepository;
import com.campusconnect.backend.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest request) {

        if (request.getName() == null || request.getName().isBlank()
                || request.getEmail() == null || request.getEmail().isBlank()
                || request.getStudentId() == null || request.getStudentId().isBlank()
                || request.getPassword() == null || request.getPassword().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please fill in all required fields."
            );
        }

        String email = request.getEmail().trim().toLowerCase();

        if (studentRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered."
            );
        }

        if (studentRepository.existsByStudentId(request.getStudentId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Student ID is already registered."
            );
        }

        Student student = new Student();

        student.setName(request.getName().trim());
        student.setEmail(email);
        student.setStudentId(request.getStudentId().trim());
        student.setDepartment(request.getDepartment());
        student.setAcademicYear(request.getAcademicYear());
        student.setSection(request.getSection());
        student.setPassword(passwordEncoder.encode(request.getPassword()));
        student.setRole("STUDENT");

        Student savedStudent = studentRepository.save(student);

        return createAuthResponse(savedStudent);
    }

    public AuthResponse login(LoginRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        Student student = studentRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password."
                ));

        if (!passwordEncoder.matches(
                request.getPassword(),
                student.getPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password."
            );
        }

        AuthResponse response = createAuthResponse(student);

        String token = jwtService.generateToken(
                student.getEmail(),
                student.getRole()
        );

        response.setToken(token);

        return response;
    }

    private AuthResponse createAuthResponse(Student student) {

        return new AuthResponse(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getStudentId(),
                student.getDepartment(),
                student.getAcademicYear(),
                student.getSection(),
                student.getRole()
        );
    }
}
