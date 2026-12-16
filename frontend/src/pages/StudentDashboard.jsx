
import { Link } from "react-router-dom";
import {
  FilePlus,
  ClipboardList,
  Clock,
  CheckCircle,
  ArrowRight,
  Bell,
  User,
  TrendingUp,
  Eye,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getMyComplaints } from "../services/complaintService";
import { useAuth } from "../context/AuthContext";

function StudentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    getMyComplaints().then(setComplaints);
  }, []);

  const total = complaints.length;

  const pending = complaints.filter(
    (c) => c.status === "PENDING"
  ).length;

  const progress = complaints.filter(
    (c) => c.status === "IN_PROGRESS"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "RESOLVED"
  ).length;

  const resolutionRate = total
    ? Math.round((resolved / total) * 100)
    : 0;

  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 4);

  return (
    <div className="page-container">
      <div className="welcome-banner">
        <div>
          <span>STUDENT PORTAL</span>
          <h1>
            Welcome, {user?.name?.split(" ")[0] || "Student"}!
          </h1>
          <p>
            Your campus concerns, organised and tracked in one place.
          </p>
        </div>
        <FilePlus size={65} />
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <ClipboardList />
          </div>
          <p>Total Complaints</p>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Clock />
          </div>
          <p>Pending</p>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <Clock />
          </div>
          <p>In Progress</p>
          <h2>{progress}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle />
          </div>
          <p>Resolved</p>
          <h2>{resolved}</h2>
        </div>
      </div>

      <div className="content-card resolution-card">
        <div className="section-heading">
          <div>
            <h2>Complaint Resolution</h2>
            <p>Your overall complaint resolution progress</p>
          </div>
          <TrendingUp size={24} />
        </div>

        <div className="resolution-info">
          <h2>{resolutionRate}%</h2>
          <span>{resolved} out of {total} complaints resolved</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill green-fill"
            style={{ width: `${resolutionRate}%` }}
          />
        </div>
      </div>

      <div className="dashboard-actions">
        <Link
          to="/student/submit-complaint"
          className="action-card"
        >
          <FilePlus size={28} />
          <h3>Submit a Complaint</h3>
          <p>Report an issue or concern on campus.</p>
          <span>
            Submit now <ArrowRight size={16} />
          </span>
        </Link>

        <Link
          to="/student/my-complaints"
          className="action-card"
        >
          <ClipboardList size={28} />
          <h3>Track My Complaints</h3>
          <p>Check the progress of your submitted complaints.</p>
          <span>
            View complaints <ArrowRight size={16} />
          </span>
        </Link>

        <Link
          to="/student/notifications"
          className="action-card"
        >
          <Bell size={28} />
          <h3>Notifications</h3>
          <p>Stay updated about your complaint status.</p>
          <span>
            View notifications <ArrowRight size={16} />
          </span>
        </Link>

        <Link
          to="/student/profile"
          className="action-card"
        >
          <User size={28} />
          <h3>My Profile</h3>
          <p>View and update your student information.</p>
          <span>
            View profile <ArrowRight size={16} />
          </span>
        </Link>
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Recent Complaints</h2>
            <p>Your latest submitted complaints</p>
          </div>

          <Link to="/student/my-complaints">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {recentComplaints.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={36} />
            <h3>No complaints yet</h3>
            <p>Your submitted complaints will appear here.</p>
          </div>
        ) : (
          <div className="recent-list">
            {recentComplaints.map((complaint) => (
              <div className="recent-item" key={complaint.id}>
                <div>
                  <strong>{complaint.title}</strong>
                  <small>
                    {complaint.department} ·{" "}
                    {complaint.createdAt
                      ? new Date(complaint.createdAt).toLocaleDateString()
                      : "Date unavailable"}
                  </small>
                </div>

                <div className="recent-actions">
                  <span
                    className={`status ${(complaint.status || "PENDING").toLowerCase()}`}
                  >
                    {(complaint.status || "PENDING").replace("_", " ")}
                  </span>

                  <Link to={`/student/complaints/${complaint.id}`}>
                    <Eye size={16} /> View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
