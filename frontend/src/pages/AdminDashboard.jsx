
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Building2,
  AlertTriangle,
  ListTodo,
  FileBarChart,
} from "lucide-react";
import { getAllComplaints } from "../services/complaintService";

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    getAllComplaints().then(setComplaints);
  }, []);

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === "PENDING").length;
  const progress = complaints.filter((c) => c.status === "IN_PROGRESS").length;
  const resolved = complaints.filter((c) => c.status === "RESOLVED").length;

  const highPriority = complaints.filter((c) => c.priority === "HIGH").length;
  const mediumPriority = complaints.filter((c) => c.priority === "MEDIUM").length;
  const lowPriority = complaints.filter((c) => c.priority === "LOW").length;

  const percentage = (value) =>
    total ? Math.round((value / total) * 100) : 0;

  const departmentStats = Object.entries(
    complaints.reduce((acc, complaint) => {
      const department = complaint.department || "Unspecified";
      acc[department] = (acc[department] || 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  return (
    <div className="page-container">
      <div className="welcome-banner admin-banner">
        <div>
          <span>ADMINISTRATOR PORTAL</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor campus complaints and manage their resolution.</p>
        </div>
        <ClipboardList size={65} />
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><ClipboardList /></div>
          <p>Total Complaints</p>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><Clock /></div>
          <p>Pending</p>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><AlertCircle /></div>
          <p>In Progress</p>
          <h2>{progress}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle /></div>
          <p>Resolved</p>
          <h2>{resolved}</h2>
        </div>
      </div>

      <div className="dashboard-two-column">
        <div className="content-card">
          <div className="section-heading">
            <div>
              <h2>Complaint Overview</h2>
              <p>Current complaint statistics</p>
            </div>
            <span className="priority high">
              {highPriority} High Priority
            </span>
          </div>

          <div className="overview-bars">
            {[
              { label: "Pending", count: pending, className: "orange-fill" },
              { label: "In Progress", count: progress, className: "blue-fill" },
              { label: "Resolved", count: resolved, className: "green-fill" },
            ].map((item) => (
              <div key={item.label}>
                <div className="bar-label">
                  <span>{item.label}</span>
                  <strong>{item.count} ({percentage(item.count)}%)</strong>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${item.className}`}
                    style={{ width: `${percentage(item.count)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card">
          <div className="section-heading">
            <div>
              <h2>Priority Breakdown</h2>
              <p>Complaints by priority level</p>
            </div>
            <AlertTriangle size={22} />
          </div>

          <div className="priority-stat-list">
            <div className="priority-stat-item">
              <span className="priority high">High</span>
              <strong>{highPriority}</strong>
            </div>
            <div className="priority-stat-item">
              <span className="priority medium">Medium</span>
              <strong>{mediumPriority}</strong>
            </div>
            <div className="priority-stat-item">
              <span className="priority low">Low</span>
              <strong>{lowPriority}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Department-wise Complaints</h2>
            <p>Number of complaints received by each department</p>
          </div>
          <Building2 size={22} />
        </div>

        {departmentStats.length === 0 ? (
          <div className="empty-state">
            <Building2 size={36} />
            <h3>No department data available</h3>
          </div>
        ) : (
          <div className="department-stats">
            {departmentStats.map(([department, count]) => (
              <div className="department-stat" key={department}>
                <div className="bar-label">
                  <span>{department}</span>
                  <strong>{count}</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill purple-fill"
                    style={{ width: `${percentage(count)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Recent Complaints</h2>
            <p>Latest complaints submitted by students</p>
          </div>
          <Link to="/admin/complaints">
            Manage all <ArrowRight size={16} />
          </Link>
        </div>

        {recentComplaints.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={36} />
            <h3>No complaints available</h3>
          </div>
        ) : (
          <div className="recent-list">
            {recentComplaints.map((complaint) => (
              <div className="recent-item" key={complaint.id}>
                <div>
                  <strong>{complaint.title}</strong>
                  <small>
                    {complaint.studentName} · {complaint.department}
                  </small>
                </div>

                <div className="recent-actions">
                  <span className={`status ${(complaint.status || "PENDING").toLowerCase()}`}>
                    {(complaint.status || "PENDING").replace("_", " ")}
                  </span>

                  <Link to={`/student/complaints/${complaint.id}`}>
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Frequently used administrator options</p>
          </div>
          <ListTodo size={22} />
        </div>

        <div className="admin-quick-actions">
          <Link to="/admin/complaints">
            <ClipboardList size={20} />
            Manage Complaints
            <ArrowRight size={16} />
          </Link>

          <Link to="/admin/complaints">
            <AlertTriangle size={20} />
            Review Pending Complaints
            <ArrowRight size={16} />
          </Link>

          <Link to="/admin/reports">
            <FileBarChart size={20} />
            Reports & Analytics
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
