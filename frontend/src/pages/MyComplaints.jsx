
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Plus, Search, Eye } from "lucide-react";
import { getMyComplaints } from "../services/complaintService";

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    getMyComplaints().then(setComplaints);
  }, []);

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.title.toLowerCase().includes(search.toLowerCase()) ||
      complaint.id.toString().includes(search);

    const matchesFilter =
      filter === "ALL" || complaint.status === filter;

    return matchesSearch && matchesFilter;
  });

  const formatStatus = (status) =>
    status.replace("_", " ").toLowerCase();

  return (
    <div className="page-container">
      <div className="page-heading heading-between">
        <div>
          <h1>My Complaints</h1>
          <p>View and track all your submitted complaints.</p>
        </div>

        <Link to="/student/submit-complaint" className="primary-link">
          <Plus size={18} /> New Complaint
        </Link>
      </div>

      <div className="content-card">
        <div className="toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search complaints..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>

        {filteredComplaints.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={40} />
            <h3>No complaints found</h3>
            <p>Try another search or submit a new complaint.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredComplaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td>
                      <strong>{complaint.title}</strong>
                      <small>CC-{complaint.id}</small>
                    </td>

                    <td>{complaint.department}</td>

                    <td>
                      {new Date(
                        complaint.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <span
                        className={`priority ${complaint.priority.toLowerCase()}`}
                      >
                        {complaint.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status ${complaint.status.toLowerCase()}`}
                      >
                        {formatStatus(complaint.status)}
                      </span>
                    </td>

                    <td>
                      <Link
                        to={`/student/complaints/${complaint.id}`}
                        className="view-details-link"
                      >
                        <Eye size={15} />
                        View Details
                      </Link>
                    </td>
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

export default MyComplaints;

