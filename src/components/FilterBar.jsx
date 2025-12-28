const FilterBar = ({ filters, setFilters }) => {
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <h6 className="card-title mb-3">
          <i className="bi bi-funnel me-2"></i>
          Filters
        </h6>
        
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label small text-muted">Status</label>
            <select 
              className="form-select form-select-sm"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          
          <div className="col-md-4">
            <label className="form-label small text-muted">Category</label>
            <select 
              className="form-select form-select-sm"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="scheduling">Scheduling</option>
              <option value="finance">Finance</option>
              <option value="technical">Technical</option>
              <option value="safety">Safety</option>
              <option value="general">General</option>
            </select>
          </div>
          
          <div className="col-md-4">
            <label className="form-label small text-muted">Priority</label>
            <select 
              className="form-select form-select-sm"
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        
        {(filters.status !== "all" || filters.category !== "all" || filters.priority !== "all") && (
          <button 
            className="btn btn-sm btn-outline-secondary mt-3"
            onClick={() => setFilters({ status: "all", category: "all", priority: "all" })}
          >
            <i className="bi bi-x-circle me-1"></i>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;