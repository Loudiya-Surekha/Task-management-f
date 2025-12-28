import { useEffect, useState } from "react";
import { getTasks } from "../api/api";
import SummaryCards from "../components/SummaryCards";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import FilterBar from "../components/FilterBar";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filters, setFilters] = useState({
    status: "all",
    category: "all",
    priority: "all"
  });

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      // Fix: Ensure we always get an array from the response
      const tasksData = res.data?.data || res.data || [];
      const tasksArray = Array.isArray(tasksData) ? tasksData : [];
      
      console.log("Fetched tasks:", tasksArray);
      setTasks(tasksArray);
      setFilteredTasks(tasksArray);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setTasks([]);
      setFilteredTasks([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    // Ensure tasks is an array before filtering
    if (!Array.isArray(tasks)) {
      console.error("Tasks is not an array:", tasks);
      setFilteredTasks([]);
      return;
    }

    let filtered = [...tasks];

    if (filters.status !== "all") {
      filtered = filtered.filter(task => task.status === filters.status);
    }

    if (filters.category !== "all") {
      filtered = filtered.filter(task => task.category === filters.category);
    }

    if (filters.priority !== "all") {
      filtered = filtered.filter(task => task.priority === filters.priority);
    }

    setFilteredTasks(filtered);
  }, [filters, tasks]);

  return (
    <div className="container">
      <div className="row mb-4">
        <div className="col">
          <h2 className="mb-3">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </h2>
        </div>
      </div>

      <SummaryCards tasks={tasks} />

      <div className="row mb-4">
        <div className="col-lg-4 mb-4 mb-lg-0">
          <TaskForm onTaskCreated={fetchTasks} />
        </div>
        <div className="col-lg-8">
          <FilterBar filters={filters} setFilters={setFilters} />
          <TaskList tasks={filteredTasks} onTaskUpdate={fetchTasks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;