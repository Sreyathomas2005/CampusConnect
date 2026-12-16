
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  MapPin,
  Building2,
  CalendarDays,
  Clock,
  Flag,
} from "lucide-react";
import { getComplaintById } from "../services/complaintService";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getComplaintById(id)
      .then(setComplaint)
      .finally(() => setLoading(false));
  }, [id]);

  const formatStatus = (status) =>
    status.replace("_", " ").toLowerCase();

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <div className="page-container">
        <p>Loading complaint details...</p>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="page-container">
        <div className="content-card empty-state">
          <ClipboardList size={40} />
          <h2>Complaint not found</h2>
          <p>This complaint may not exist.</p>
          <Link to="/student/my-complaints" className="primary-link">
            Back to My Complaints
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Link to="/student/my-complaints" className="back-link">
        <ArrowLeft size={17} />
        Back to My Complaints
      </Link>

      <div className="page-heading">
        <div>
          <h1>Complaint Details</h1>
          <p>View the information and progress of your complaint.</p>
        </div>
      </div>

      <div className="content-card complaint-detail-card">
        <div className="detail-top">
          <div>
            <span className="detail-id">CC-{complaint.id}</span>
            <h2>{complaint.title}</h2>
            <p>Submitted on {formatDate(complaint.createdAt)}</p>
          </div>

          <span
            className={`status ${complaint.status.toLowerCase()}`}
          >
            {formatStatus(complaint.status)}
          </span>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <Building2 size={19} />
            <div>
              <small>Department</small>
              <strong>{complaint.department}</strong>
            </div>
          </div>

          <div className="detail-item">
            <ClipboardList size={19} />
            <div>
              <small>Category</small>
              <strong>
                {complaint.category.replace("_", " ")}
              </strong>
            </div>
          </div>

          <div className="detail-item">
            <MapPin size={19} />
            <div>
              <small>Location</small>
              <strong>{complaint.location}</strong>
            </div>
          </div>

          <div className="detail-item">
            <Flag size={19} />
            <div>
              <small>Priority</small>
              <strong>{complaint.priority}</strong>
            </div>
          </div>

          <div className="detail-item">
            <CalendarDays size={19} />
            <div>
              <small>Submitted by</small>
              <strong>{complaint.studentName}</strong>
            </div>
          </div>

          <div className="detail-item">
            <Clock size={19} />
            <div>
              <small>Last updated</small>
              <strong>
                {formatDate(
                  complaint.statusHistory?.[
                    complaint.statusHistory.length - 1
                  ]?.changedAt || complaint.createdAt
                )}
              </strong>
            </div>
          </div>
        </div>

        <div className="complaint-description">
          <h3>Description</h3>
          <p>{complaint.description}</p>
        </div>
      </div>

      <div className="content-card history-card">
        <h2>Status History</h2>
        <p className="history-subtitle">
          Follow the progress of your complaint.
        </p>

        <div className="status-timeline">
          {[...(complaint.statusHistory || [])]
            .reverse()
            .map((item, index) => (
              <div className="timeline-item" key={`${item.status}-${item.changedAt}-${index}`}>
                <div className="timeline-marker"></div>

                <div className="timeline-content">
                  <strong>
                    {item.status === "SUBMITTED"
                      ? "Complaint Submitted"
                      : formatStatus(item.status)
                    }
                  </strong>

                  <p>{item.note}</p>

                  <small>{formatDate(item.changedAt)}</small>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default ComplaintDetails;
