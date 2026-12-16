
import { useEffect, useState } from "react";
import { Search, ClipboardList, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getAllComplaints,
  updateComplaint,
} from "../services/complaintService";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const loadComplaints = async () => {
    const data = await getAllComplaints();
    setComplaints(data);
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleUpdate = async (id, field, value) => {
    await updateComplaint(id, { [field]: value });
    await loadComplaints();
  };

  const departments = [
    ...new Set(complaints.map((c) => c.department).filter(Boolean)),
  ];

  const categories = [
    ...new Set(complaints.map((c) => c.category).filter(Boolean)),
  ];

  const filteredComplaints = complaints.filter((complaint) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      complaint.title,
      complaint.id,
      complaint.studentName,
      complaint.studentEmail,
      complaint.department,
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchText)
    );

    const matchesStatus =
      statusFilter === "ALL" || complaint.status === statusFilter;

    const matchesDepartment =
      departmentFilter === "ALL" ||
      complaint.department === departmentFilter;

    const matchesCategory =
      categoryFilter === "ALL" ||
      complaint.category === categoryFilter;

    const matchesPriority =
      priorityFilter === "ALL" ||
      complaint.priority === priorityFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesDepartment &&
      matchesCategory &&
      matchesPriority
    );
  });

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setDepartmentFilter("ALL");
    setCategoryFilter("ALL");
    setPriorityFilter("ALL");
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Manage Complaints</h1>
        <p>
          Review complaints, view details, and manage their status and priority.
        </p>
      </div>

      <div className="content-card">
        <div className="toolbar">
          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search title, ID, student email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="ALL">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="ALL">All Priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <button
            type="button"
            className="secondary-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>

        <p className="filter-result-count">
          Showing {filteredComplaints.length} of {complaints.length} complaints
        </p>

        {filteredComplaints.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={40} />
            <h3>No complaints found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredComplaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td>
                      <strong>{complaint.title}</strong>
                      <small>CC-{complaint.id}</small>
                      <small>{complaint.location || "No location provided"}</small>
                    </td>

                    <td>
                      {complaint.studentName}
                      <small>{complaint.studentEmail}</small>
                    </td>

                    <td>{complaint.department || "—"}</td>

                    <td>{complaint.category || "—"}</td>

                    <td>
                      <select
                        value={complaint.priority || "MEDIUM"}
                        onChange={(e) =>
                          handleUpdate(
                            complaint.id,
                            "priority",
                            e.target.value
                          )
                        }
                      >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                      </select>
                    </td>

                    <td>
                      <select
                        value={complaint.status}
                        onChange={(e) =>
                          handleUpdate(
                            complaint.id,
                            "status",
                            e.target.value
                          )
                        }
                      >
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="RESOLVED">Resolved</option>
                      </select>
                    </td>

                    <td>
                      <Link
                        to={`/student/complaints/${complaint.id}`}
                        className="view-details-link"
                      >
                        <Eye size={16} />
                        View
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

export default ManageComplaints;
