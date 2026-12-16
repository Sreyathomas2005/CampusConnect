# CampusConnect – Campus Complaint Management System

CampusConnect is a full-stack web application designed to simplify communication between students and college administration by providing a centralized platform to submit, manage, and track campus-related complaints.

## Features

### Student
- Student registration and secure login.
- Submit complaints with category, department, location, and description.
- View and track submitted complaints.
- Check complaint status and status history.
- Receive notifications when complaint status changes.
- Manage personal profile.

### Admin
- Secure admin login.
- View and manage all student complaints.
- Search and filter complaints.
- Update complaint status and priority.
- View complaint details and status history.
- Monitor complaint statistics and reports.

### Security
- JWT-based authentication.
- BCrypt password encryption.
- Role-based authorization for students and administrators.
- Students can only access their own complaints and notifications.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Security | Spring Security, JWT, BCrypt |
| API Communication | REST APIs |
| Build Tool | Maven |
| Development Tools | VS Code, Postman, MySQL Workbench |

## Project Structure

```text
CampusConnect/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── src/main/java/com/campusconnect/backend/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── security/
│   │   └── service/
│   └── pom.xml
│
└── README.md
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CampusConnect
```

### 2. Database Setup

- Install and start MySQL.
- Create a database named `campusconnect_db`.
- Configure database credentials in `backend/src/main/resources/application.properties`.

### 3. Run the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Future Enhancements

- AI-based automatic complaint classification.
- Email notifications.
- Complaint analytics and visualization.
- Deployment to a cloud platform.

## 📸 Project Screenshots

### Student Dashboard
![Student Dashboard](screenshots/student-dashboard.png)

### Submit Complaint
![Submit Complaint](screenshots/submit-complaint.png)

### My Complaints
![My Complaints](screenshots/my-complaints.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Manage Complaints
![Manage Complaints](screenshots/manage-complaints.png)

## Author

**Sreya Mary Thomas**

B.Tech – Computer Science and Engineering

SRM Institute of Science and Technology