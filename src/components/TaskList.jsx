import { useState } from "react";

const TaskList = ({ tasks, onTaskUpdate }) => {
  const [expandedTask, setExpandedTask] = useState(null);

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card shadow-sm">
        <div className="card-body text-center py-5">
          <i className="bi bi-inbox display-1 text-muted"></i>
          <h5 className="mt-3 text-muted">No tasks found</h5>
          <p className="text-muted">Create a new task to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white fw-bold d-flex justify-content-between align-items-center">
        <span>
          <i className="bi bi-list-task"></i> Tasks ({tasks.length})
        </span>
        <button 
          className="btn btn-sm btn-light"
          onClick={onTaskUpdate}
          title="Refresh tasks"
        >
          <i className="bi bi-arrow-clockwise"></i> Refresh
        </button>
      </div>
      <ul className="list-group list-group-flush">
        {tasks.map((task) => (
          <li className="list-group-item task-item" key={task.id}>
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                {/* Title */}
                <div className="d-flex align-items-center mb-2">
                  <h6 className="mb-0 me-2 fw-bold">{task.title}</h6>
                </div>

                {/* Category and Priority Badges */}
                <div className="mb-2">
                  <span className={`badge bg-${getCategoryColor(task.category)} me-2`}>
                    <i className={`bi ${getCategoryIcon(task.category)} me-1`}></i>
                    {task.category}
                  </span>
                  <span className={`badge bg-${getPriorityColor(task.priority)}`}>
                    <i className="bi bi-exclamation-circle me-1"></i>
                    {task.priority} priority
                  </span>
                </div>

                {/* Due Date and Assigned Person */}
                <div className="d-flex align-items-center text-muted small mb-2">
                  <div className="me-3">
                    <i className="bi bi-calendar-event me-1"></i>
                    <span>Due: {task.due_date || 'Not set'}</span>
                  </div>
                  <div>
                    <i className="bi bi-person-circle me-1"></i>
                    <span>Assigned: {task.assigned_to || 'Unassigned'}</span>
                  </div>
                </div>

                {/* Description (collapsible) */}
                {expandedTask === task.id && (
                  <div className="mt-2">
                    <p className="text-muted mb-2">{task.description}</p>
                    
                    {task.suggested_actions && task.suggested_actions.length > 0 && (
                      <div className="alert alert-light py-2 mb-2">
                        <small className="fw-bold">
                          <i className="bi bi-lightbulb me-1"></i>
                          Suggested Actions:
                        </small>
                        <ul className="mb-0 mt-1 ps-3">
                          {task.suggested_actions.map((action, idx) => (
                            <li key={idx}><small>{action}</small></li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-2">
                      <small className="text-muted">
                        <i className="bi bi-clock-history me-1"></i>
                        Created: {new Date(task.created_at).toLocaleString()}
                      </small>
                    </div>
                  </div>
                )}

                <button
                  className="btn btn-link btn-sm p-0 text-decoration-none"
                  onClick={() =>
                    setExpandedTask(expandedTask === task.id ? null : task.id)
                  }
                >
                  <small>
                    <i className={`bi ${expandedTask === task.id ? 'bi-chevron-up' : 'bi-chevron-down'} me-1`}></i>
                    {expandedTask === task.id ? "Show less" : "Show more"}
                  </small>
                </button>
              </div>

              {/* Status Indicator */}
              <div className="d-flex flex-column align-items-end">
                <div className={`status-indicator status-${task.status} mb-2`}>
                  <i className={`bi ${getStatusIcon(task.status)} me-1`}></i>
                  <span className="text-capitalize">{task.status.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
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

const getCategoryIcon = (category) => {
  const map = {
    scheduling: "bi-calendar-check",
    finance: "bi-currency-dollar",
    technical: "bi-tools",
    safety: "bi-shield-check",
    general: "bi-tag",
  };
  return map[category] || "bi-tag";
};

const getPriorityColor = (priority) => {
  const map = {
    high: "danger",
    medium: "warning",
    low: "secondary",
  };
  return map[priority] || "secondary";
};

const getStatusIcon = (status) => {
  const map = {
    pending: "bi-clock-history",
    in_progress: "bi-arrow-repeat",
    completed: "bi-check-circle-fill",
  };
  return map[status] || "bi-circle";
};

export default TaskList;