import './App.css';
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-primary mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-clipboard-check me-2"></i>
            Smart Site Task Manager
          </span>
        </div>
      </nav>
      <Dashboard />
    </div>
  );
}

export default App;