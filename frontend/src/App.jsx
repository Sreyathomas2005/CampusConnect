
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import MyComplaints from "./pages/MyComplaints";
import ManageComplaints from "./pages/ManageComplaints";
import Notifications from "./pages/Notifications";
import ComplaintDetails from "./pages/ComplaintDetails";
import Profile from "./pages/Profile";
import AdminReports from "./pages/AdminReports";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Only Routes */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route
            path="/student/submit-complaint"
            element={<SubmitComplaint />}
          />
          <Route
            path="/student/my-complaints"
            element={<MyComplaints />}
          />
          <Route
            path="/student/complaints/:id"
            element={<ComplaintDetails />}
          />
          <Route
            path="/student/notifications"
            element={<Notifications />}
          />
          <Route
            path="/student/profile"
            element={<Profile />}
          />
        </Route>

        {/* Admin Only Routes */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route
            path="/admin/complaints"
            element={<ManageComplaints />}
          />
          <Route
            path="/admin/reports"
            element={<AdminReports />}
          />
        </Route>

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/student" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
