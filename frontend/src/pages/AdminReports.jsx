
import { useEffect, useState } from "react";
import { Download, FileBarChart, ClipboardList } from "lucide-react";
import { getAllComplaints } from "../services/complaintService";

function AdminReports() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    getAllComplaints().then(setComplaints);
  }, []);

  const total = complaints.length;

  const pending = complaints.filter(
    (c) => c.status === "PENDING"
  ).length;

  const inProgress = complaints.filter(
    (c) => c.status === "IN_PROGRESS"
  ).length;

  const resolved = complaints.filter(
    (c) => c.status === "RESOLVED"
  ).length;

  const high = complaints.filter(
    (c) => c.priority === "HIGH"
  ).length;

  const medium = complaints.filter(
    (c) => c.priority === "MEDIUM"
  ).length;

  const low = complaints.filter(
    (c) => c.priority === "LOW"
  ).length;

  const percentage = (value) =>
    total ? Math.round((value / total) * 100) : 0;

  const departmentStats = Object.entries(
    complaints.reduce((result, complaint) => {
      const department = complaint.department || "Unspecified";
      result[department] = (result[department] || 0) + 1;
      return result;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const downloadCSV = () => {
    const headers = [
      "Complaint ID",
      "Title",
      "Student Name",
      "Student Email",
      "Department",
      "Category",
      "Priority",
      "Status",
      "Location",
      "Description",
    ];

    const rows = complaints.map((c) => [
      c.id,
      c.title,
      c.studentName,
      c.studentEmail,
      c.department,
      c.category,
      c.priority,
      c.status,
      c.location,
      c.description,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CampusConnect_Complaint_Report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const statusData = [
    { label: "Pending", count: pending, color: "#f59e0b" },
    { label: "In Progress", count: inProgress, color: "#3b82f6" },
    { label: "Resolved", count: resolved, color: "#16a34a" },
  ];

  const priorityData = [
    { label: "High", count: high, color: "#dc2626" },
    { label: "Medium", count: medium, color: "#f59e0b" },
    { label: "Low", count: low, color: "#16a34a" },
  ];

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Reports & Analytics</h1>
        <p>
          Analyse campus complaints and download detailed reports.
        </p>
      </div>

      <div className="report-actions">
        <div>
          <FileBarChart size={28} />
          <div>
            <strong>Complaint Report</strong>
            <p>Export all complaint records as a CSV file.</p>
          </div>
        </div>

        <button
          type="button"
          className="report-download-button"
          onClick={downloadCSV}
          disabled={complaints.length === 0}
        >
          <Download size={18} />
          Download CSV
        </button>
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
            <ClipboardList />
          </div>
          <p>Pending</p>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <ClipboardList />
          </div>
          <p>In Progress</p>
          <h2>{inProgress}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ClipboardList />
          </div>
          <p>Resolved</p>
          <h2>{resolved}</h2>
        </div>
      </div>

      <div className="report-grid">
        <div className="content-card">
          <div className="section-heading">
            <div>
              <h2>Status Distribution</h2>
              <p>Complaints grouped by current status</p>
            </div>
          </div>

          <div className="report-bars">
            {statusData.map((item) => (
              <div className="report-bar-item" key={item.label}>
                <div className="bar-label">
                  <span>{item.label}</span>
                  <strong>
                    {item.count} ({percentage(item.count)}%)
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${percentage(item.count)}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card">
          <div className="section-heading">
            <div>
              <h2>Priority Distribution</h2>
              <p>Complaints grouped by priority</p>
            </div>
          </div>

          <div className="report-bars">
            {priorityData.map((item) => (
              <div className="report-bar-item" key={item.label}>
                <div className="bar-label">
                  <span>{item.label}</span>
                  <strong>
                    {item.count} ({percentage(item.count)}%)
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${percentage(item.count)}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content-card">
        <div className="section-heading">
          <div>
            <h2>Department-wise Report</h2>
            <p>Complaint count for each department</p>
          </div>
        </div>

        {departmentStats.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={36} />
            <h3>No report data available</h3>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Total Complaints</th>
                  <th>Percentage</th>
                </tr>
              </thead>

              <tbody>
                {departmentStats.map(([department, count]) => (
                  <tr key={department}>
                    <td>{department}</td>
                    <td>{count}</td>
                    <td>{percentage(count)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminReports;
