import { useState } from "react";
import { createTask } from "../api/api";

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const taskData = {
        title,
        description,
        due_date: dueDate || null,
        assigned_to: assignedTo || null,
      };

      const res = await createTask(taskData);
      
      if (res.data) {
        setPreview(res.data);
        
        // Reset form after 2 seconds
        setTimeout(() => {
          onTaskCreated();
          setTitle("");
          setDescription("");
          setDueDate("");
          setAssignedTo("");
          setPreview(null);
        }, 2000);
      }
    } catch (error) {
      console.error("Failed to create task:", error);
      const errorMessage = error.response?.data?.error || error.message || "Failed to create task. Please check your connection and try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title mb-3">
          <i className="bi bi-plus-circle"></i> Create New Task
        </h5>
        
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">
              <i className="bi bi-pencil me-1"></i>
              Task Title *
            </label>
            <input
              className="form-control"
              placeholder="e.g., Schedule urgent meeting with client"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              <i className="bi bi-text-paragraph me-1"></i>
              Description *
            </label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Provide detailed information about the task..."
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                <i className="bi bi-calendar-event me-1"></i>
                Due Date
              </label>
              <input
                type="date"
                className="form-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                <i className="bi bi-person-circle me-1"></i>
                Assign To
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter person's name"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Creating Task...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                Create Task
              </>
            )}
          </button>
        </form>

        {preview && (
          <div className="alert alert-success mt-3 animate__animated animate__fadeIn">
            <h6 className="alert-heading">
              <i className="bi bi-robot"></i> AI Auto-Classification Complete!
            </h6>
            <hr />
            <div className="row">
              <div className="col-md-4">
                <strong>Category:</strong>
                <br />
                <span className={`badge bg-${getCategoryColor(preview.category)} mt-1`}>
                  {preview.category}
                </span>
              </div>
              <div className="col-md-4">
                <strong>Priority:</strong>
                <br />
                <span className={`badge bg-${getPriorityColor(preview.priority)} mt-1`}>
                  {preview.priority}
                </span>
              </div>
              <div className="col-md-4">
                <strong>Status:</strong>
                <br />
                <span className="badge bg-warning mt-1">{preview.status}</span>
              </div>
            </div>

            {preview.suggested_actions && preview.suggested_actions.length > 0 && (
              <div className="mt-3">
                <strong>Suggested Actions:</strong>
                <ul className="mb-0 mt-2">
                  {preview.suggested_actions.map((action, idx) => (
                    <li key={idx}>{action}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const getCategoryColor = (category) => {
  const map = {
    scheduling: "primary",
    finance: "success",
    technical: "warning",
    safety: "danger",
    general: "secondary",
  };
  return map[category] || "secondary";
};

const getPriorityColor = (priority) => {
  const map = {
    high: "danger",
    medium: "warning",
    low: "secondary",
  };
  return map[priority] || "secondary";
};

export default TaskForm;