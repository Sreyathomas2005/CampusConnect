
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateUserProfile } from "../services/authService";
import {
  UserCircle,
  Mail,
  GraduationCap,
  Save,
  Pencil,
} from "lucide-react";
import {
  academicDepartments,
  academicYears,
  sections,
} from "../data/departments";

function Profile() {
  const { user, updateProfile } = useAuth();

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: user?.name || "",
    studentId: user?.studentId || "",
    department: user?.department || "",
    academicYear: user?.academicYear || "",
    section: user?.section || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = () => {
    setFormData({
      name: user?.name || "",
      studentId: user?.studentId || "",
      department: user?.department || "",
      academicYear: user?.academicYear || "",
      section: user?.section || "",
    });

    setSuccess("");
    setError("");
    setEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      studentId: user?.studentId || "",
      department: user?.department || "",
      academicYear: user?.academicYear || "",
      section: user?.section || "",
    });

    setEditing(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const updatedUser = await updateUserProfile(
        user.id,
        formData
      );

      updateProfile(updatedUser);
      setEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(err.message || "Could not update your profile.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="page-container">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View and manage your student information.</p>
        </div>
      </div>

      <div className="content-card profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserCircle size={55} />
          </div>

          <div>
            <h2>{user.name}</h2>
            <p>Student Account</p>
            <span className="profile-role">STUDENT</span>
          </div>

          {!editing && (
            <button
              type="button"
              className="profile-edit-button"
              onClick={handleEdit}
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}
        </div>

        {success && (
          <div className="profile-success">{success}</div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="profile-section-heading">
            <h3>Personal Information</h3>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!editing}
                required
                maxLength="100"
              />
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <div className="profile-email-field">
                <Mail size={17} />
                <input
                  type="email"
                  value={user.email || ""}
                  disabled
                />
              </div>
              <small>Email address cannot be changed here.</small>
            </div>

            <div className="profile-field">
              <label>Student ID</label>
              <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                disabled={!editing}
                required
              />
            </div>

            <div className="profile-field">
              <label>Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                disabled={!editing}
                required
              >
                <option value="">Select department</option>
                {academicDepartments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>

            <div className="profile-field">
              <label>Academic Year</label>
              <select
                name="academicYear"
                value={formData.academicYear}
                onChange={handleChange}
                disabled={!editing}
                required
              >
                <option value="">Select year</option>
                {academicYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="profile-field">
              <label>Section</label>
              <select
                name="section"
                value={formData.section}
                onChange={handleChange}
                disabled={!editing}
                required
              >
                <option value="">Select section</option>
                {sections.map((section) => (
                  <option key={section} value={section}>
                    {section}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {editing && (
            <div className="profile-actions">
              <button
                type="button"
                className="profile-cancel-button"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="profile-save-button"
                disabled={loading}
              >
                <Save size={17} />
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </form>

        <div className="profile-account-info">
          <GraduationCap size={20} />
          <div>
            <strong>CampusConnect Student</strong>
            <p>Your information is used for campus complaint management.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
