const SummaryCards = ({ tasks }) => {
  // Ensure tasks is an array
  const tasksArray = Array.isArray(tasks) ? tasks : [];
  
  const totalTasks = tasksArray.length;
  const pendingTasks = tasksArray.filter(t => t.status === "pending").length;
  const inProgressTasks = tasksArray.filter(t => t.status === "in_progress").length;
  const completedTasks = tasksArray.filter(t => t.status === "completed").length;

  const cards = [
    {
      title: "Total Tasks",
      count: totalTasks,
      icon: "bi-clipboard-data",
      color: "primary"
    },
    {
      title: "Pending",
      count: pendingTasks,
      icon: "bi-clock-history",
      color: "warning"
    },
    {
      title: "In Progress",
      count: inProgressTasks,
      icon: "bi-arrow-repeat",
      color: "info"
    },
    {
      title: "Completed",
      count: completedTasks,
      icon: "bi-check-circle-fill",
      color: "success"
    }
  ];

  return (
    <div className="row mb-4">
      {cards.map((card, index) => (
        <div className="col-md-3 mb-3" key={index}>
          <div className={`card shadow-sm border-${card.color}`}>
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2 text-muted">{card.title}</h6>
                  <h2 className="card-title mb-0">{card.count}</h2>
                </div>
                <div className={`text-${card.color}`}>
                  <i className={`bi ${card.icon} display-4`}></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}; 

export default SummaryCards;