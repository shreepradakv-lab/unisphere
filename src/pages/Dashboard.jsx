import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const stats = [
    { title: "Attendance", value: "85%", icon: "📊", color: "#4DB6AC" },
    { title: "Assignments", value: "3 pending", icon: "📝", color: "#9575CD" },
    { title: "Classes Today", value: "2", icon: "⏰", color: "#64B5F6" },
    { title: "Resources", value: "8", icon: "📚", color: "#F06292" }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, Shree!</h1>
          <p className="subtitle">Here's your academic overview</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderColor: stat.color }}>
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20` }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <button className="action-btn" onClick={() => navigate("/timetable")}>
            <span>📅</span>
            <span>Timetable</span>
          </button>
          <button className="action-btn" onClick={() => navigate("/attendance")}>
            <span>✅</span>
            <span>Attendance</span>
          </button>
          <button className="action-btn" onClick={() => navigate("/assignments")}>
            <span>📝</span>
            <span>Assignments</span>
          </button>
          <button className="action-btn" onClick={() => navigate("/resources")}>
            <span>📚</span>
            <span>Resources</span>
          </button>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Announcements</h2>
          <button className="view-all-btn" onClick={() => navigate("/announcements")}>
            View All
          </button>
        </div>
        <div className="announcements-preview">
          <div className="announcement-card">
            <h3>Mid-term Exam Schedule</h3>
            <p>Check the updated timetable for mid-term exams starting next week.</p>
            <span className="announcement-time">2 hours ago</span>
          </div>
          <div className="announcement-card">
            <h3>Library Maintenance</h3>
            <p>Library will be closed this Saturday for scheduled maintenance.</p>
            <span className="announcement-time">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;