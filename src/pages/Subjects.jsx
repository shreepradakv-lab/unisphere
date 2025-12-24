import "./Subjects.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SUBJECTS = [
  { 
    code: "24BECSE303", 
    name: "Operating Systems", 
    faculty: "Dr. P. Vanajakshi", 
    time: "Mon 10:00–11:30", 
    credits: 4, 
    color: "#4DB6AC",
    progress: 85
  },
  { 
    code: "24BECSE301", 
    name: "PSM", 
    faculty: "Mamatha CS", 
    time: "Tue 11:45–13:15", 
    credits: 3, 
    color: "#9575CD",
    progress: 78
  },
  { 
    code: "24BECSE302", 
    name: "OOP", 
    faculty: "Nagalaxmi", 
    time: "Wed 09:00–10:30", 
    credits: 4, 
    color: "#64B5F6",
    progress: 92
  },
  { 
    code: "24BECSE304", 
    name: "Web Technologies", 
    faculty: "Dr. Srinivas Gowda", 
    time: "Thu 14:00–15:30", 
    credits: 4, 
    color: "#F06292",
    progress: 88
  },
  { 
    code: "24BECSE305", 
    name: "Software Engineering", 
    faculty: "KH Jinatul Islam", 
    time: "Fri 10:00–11:30", 
    credits: 4, 
    color: "#81C784",
    progress: 75
  },
  { 
    code: "24BECSE306", 
    name: "Computer Networks", 
    faculty: "Kavya M", 
    time: "Fri 14:00–15:30", 
    credits: 4, 
    color: "#FFB74D",
    progress: 81
  },
  { 
    code: "24BECSE307", 
    name: "IoT", 
    faculty: "Akshitha S", 
    time: "Sat 09:00–10:30", 
    credits: 3, 
    color: "#BA68C8",
    progress: 90
  },
  { 
    code: "24BELSE307", 
    name: "LSE", 
    faculty: "Yashwanth KN", 
    time: "Sat 11:00–12:30", 
    credits: 2, 
    color: "#E57373",
    progress: 83
  },
];

function Subjects() {
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  const getProgressColor = (progress) => {
    if (progress >= 85) return "#4CAF50";
    if (progress >= 70) return "#FF9800";
    return "#F44336";
  };

  return (
    <div className="subjects-page">
      <header className="subjects-header">
        <div>
          <h1>My Subjects</h1>
          <p className="subtitle">Semester III - Computer Science</p>
        </div>
        <div className="stats-summary">
          <div className="stat-item">
            <span className="stat-value">{SUBJECTS.length}</span>
            <span className="stat-label">Total Subjects</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">
              {SUBJECTS.reduce((sum, sub) => sum + sub.credits, 0)}
            </span>
            <span className="stat-label">Total Credits</span>
          </div>
        </div>
      </header>

      <div className="subjects-grid">
        {SUBJECTS.map((subject) => (
          <div 
            key={subject.code} 
            className="subject-card"
            style={{ 
              borderLeft: `4px solid ${subject.color}`,
              borderTop: `1px solid ${subject.color}20`
            }}
          >
            <div className="subject-card-header">
              <div className="subject-code">{subject.code}</div>
              <div className="subject-credits">{subject.credits} Credits</div>
            </div>
            
            <h3 className="subject-name">{subject.name}</h3>
            
            <div className="subject-info">
              <div className="info-item">
                <span className="info-label">Faculty:</span>
                <span className="info-value">{subject.faculty}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Timing:</span>
                <span className="info-value">{subject.time}</span>
              </div>
            </div>

            <div className="progress-section">
              <div className="progress-header">
                <span>Attendance Progress</span>
                <span className="progress-percent">{subject.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{
                    width: `${subject.progress}%`,
                    backgroundColor: getProgressColor(subject.progress)
                  }}
                ></div>
              </div>
            </div>

            <div className="subject-actions">
              <button 
                className="action-btn primary"
                onClick={() => navigate("/resources")}
              >
                📚 Resources
              </button>
              <button 
                className="action-btn secondary"
                onClick={() => navigate("/attendance")}
              >
                📊 Attendance
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subjects;