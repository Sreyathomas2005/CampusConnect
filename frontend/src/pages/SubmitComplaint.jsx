
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitComplaint } from "../services/complaintService";
import { Send, FilePlus } from "lucide-react";
import { complaintDepartments } from "../data/departments";

function SubmitComplaint() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    department: "",
    description: "",
    location: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await submitComplaint(formData);
      alert("Complaint submitted successfully!");
      navigate("/student/my-complaints");
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not submit complaint."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="page-heading">
        <div className="heading-icon">
          <FilePlus size={25} />
        </div>

        <div>
          <h1>Submit a Complaint</h1>
          <p>Tell us about an issue on your campus.</p>
        </div>
      </div>

      <div className="content-card form-card">
        <form onSubmit={handleSubmit}>
          <label>Complaint Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Briefly describe the issue"
            maxLength="120"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="HOSTEL">Hostel</option>
            <option value="ACADEMICS">Academics</option>
            <option value="TRANSPORT">Transport</option>
            <option value="INFRASTRUCTURE">Infrastructure</option>
            <option value="FACILITIES">Facilities</option>
            <option value="OTHER">Other</option>
          </select>

          <label>Department Concerned</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select department</option>

            {complaintDepartments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Where did the issue occur?"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Explain the issue in detail..."
            rows="6"
            maxLength="2000"
            required
          />

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            <Send size={17} />
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SubmitComplaint;
